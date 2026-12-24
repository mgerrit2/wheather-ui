import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WeatherService } from '../rest/service/weather-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';


@Component({
  selector: 'app-wheather',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatTooltipModule,
  ],
  templateUrl: './wheather.html',
  styleUrl: './wheather.css',
})
export class Wheather {
  private readonly weatherService = inject(WeatherService);

  form = new FormGroup({
    municipalitie: new FormControl('diepenbeek', {
      nonNullable: true,
      validators: [Validators.minLength(2), Validators.maxLength(100)],
    }),
    country: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    lat: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    lon: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    timezone: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    temperatureC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    temperatureF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    isDay: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    condition: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windMph: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windKph: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windDegree: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windDir: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    pressureMb: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    pressureIn: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    precipMM: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    precipIn: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    humidity: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    cloud: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    feelslikeC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    feelslikeF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windchillC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    windchillF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    heatindexC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    heatindexF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    dewpointC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    dewpointF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    visKm: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    visMiles: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    uv: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    gustMph: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    gustkph: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    willItRain: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    chanceOfRain: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    willItSnow: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    chanceOfSnow: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    wetbulbC: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    wetbulbF: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    shortRad: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    diffRad: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    dni: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    gti: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
  });

  //region getters for formcontrol
  get getMunicipalitie(): FormControl<string> {
    return this.form.controls.municipalitie;
  }
  get getCountry(): FormControl<string> {
    return this.form.controls.country;
  }

  get getLat(): FormControl<string> {
    return this.form.controls.lat;
  }

  get getLon(): FormControl<string> {
    return this.form.controls.lon;
  }
  get getTimezone(): FormControl<string> {
    return this.form.controls.timezone;
  }
  get getTemperatureC(): FormControl<string> {
    return this.form.controls.temperatureC;
  }
  get getTemperatureF(): FormControl<string> {
    return this.form.controls.temperatureF;
  }
  get getIsDay(): FormControl<string> {
    return this.form.controls.isDay;
  }
  get getCondition(): FormControl<string> {
    return this.form.controls.condition;
  }
  get getWindMph(): FormControl<string> {
    return this.form.controls.windMph;
  }
  get getWindKph(): FormControl<string> {
    return this.form.controls.windKph;
  }
  get getWindDegree(): FormControl<string> {
    return this.form.controls.windDegree;
  }
  get getWindDir(): FormControl<string> {
    return this.form.controls.windDir;
  }
  get getPressureMb(): FormControl<string> {
    return this.form.controls.pressureMb;
  }
  get getPressureIn(): FormControl<string> {
    return this.form.controls.pressureIn;
  }
  get getPrecipMM(): FormControl<string> {
    return this.form.controls.precipMM;
  }
  get getPrecipIn(): FormControl<string> {
    return this.form.controls.precipIn;
  }
  get getHumidity(): FormControl<string> {
    return this.form.controls.humidity;
  }
  get getCloud(): FormControl<string> {
    return this.form.controls.cloud;
  }
  get getFeelslikeC(): FormControl<string> {
    return this.form.controls.feelslikeC;
  }
  get getFeelslikeF(): FormControl<string> {
    return this.form.controls.feelslikeF;
  }
  get getWindchillC(): FormControl<string> {
    return this.form.controls.windchillC;
  }
  get getWindchillF(): FormControl<string> {
    return this.form.controls.windchillF;
  }
  get getHeatindexC(): FormControl<string> {
    return this.form.controls.heatindexC;
  }
  get getHeatindexF(): FormControl<string> {
    return this.form.controls.heatindexF;
  }
  get getDewpointC(): FormControl<string> {
    return this.form.controls.dewpointC;
  }
  get getDewpointF(): FormControl<string> {
    return this.form.controls.dewpointF;
  }
  get getVisKm(): FormControl<string> {
    return this.form.controls.visKm;
  }
  get getVisMiles(): FormControl<string> {
    return this.form.controls.visMiles;
  }
  get getUV(): FormControl<string> {
    return this.form.controls.uv;
  }
  get getGustMph(): FormControl<string> {
    return this.form.controls.gustMph;
  }
  get getGustkph(): FormControl<string> {
    return this.form.controls.gustkph;
  }
  get getWillItRain(): FormControl<string> {
    return this.form.controls.willItRain;
  }
  get getChanceOfRain(): FormControl<string> {
    return this.form.controls.willItRain;
  }
  get getWillItSnow(): FormControl<string> {
    return this.form.controls.willItSnow;
  }
  get getChanceOfSnow(): FormControl<string> {
    return this.form.controls.chanceOfSnow;
  }
  get getWetbulbC(): FormControl<string> {
    return this.form.controls.wetbulbC;
  }
  get getWetbulbF(): FormControl<string> {
    return this.form.controls.wetbulbF;
  }
  get getShortRad(): FormControl<string> {
    return this.form.controls.shortRad;
  }
  get getDiffRad(): FormControl<string> {
    return this.form.controls.diffRad;
  }
  get getDni(): FormControl<string> {
    return this.form.controls.dni;
  }
  get getGti(): FormControl<string> {
    return this.form.controls.gti;
  }
  //endregion

  async updateDataEvent() {
    try {
      const result = await firstValueFrom(
        this.weatherService.getCurrentWeather(this.getMunicipalitie.value),
      );

      this.getCountry.setValue(result.location.country);
      this.getLat.setValue(result?.location?.lat.toString() ?? '');
      this.getLon.setValue(result?.location?.lon.toString() ?? '');
      this.getTimezone.setValue(result?.location?.tz_id ?? '');

      this.getTemperatureC.setValue(result?.current?.temp_c.toString() ?? '');
      this.getTemperatureF.setValue(result?.current?.temp_f.toString() ?? '');
      this.getIsDay.setValue(result?.current?.is_day.toString() ?? '');
      this.getCondition.setValue(result?.current?.condition?.text);
      this.getWindMph.setValue(result?.current?.wind_mph.toString() ?? '');
      this.getWindKph.setValue(result?.current?.wind_kph.toString() ?? '');
      this.getWindDegree.setValue(result?.current?.wind_degree.toString() ?? '');
      this.getWindDir.setValue(result?.current?.wind_dir.toString() ?? '');
      this.getPressureMb.setValue(result?.current?.pressure_mb.toString() ?? '');
      this.getPressureIn.setValue(result?.current?.pressure_in.toString() ?? '');
      this.getPrecipMM.setValue(result?.current?.precip_mm.toString() ?? '');
      this.getPrecipIn.setValue(result?.current?.precip_in.toString() ?? '');
      this.getHumidity.setValue(result?.current?.humidity.toString() ?? '');
      this.getCloud.setValue(result?.current?.cloud.toString() ?? '');
      this.getFeelslikeC.setValue(result?.current?.feelslike_c.toString() ?? '');
      this.getFeelslikeF.setValue(result?.current?.feelslike_f.toString() ?? '');
      this.getWindchillC.setValue(result?.current?.wind_mph.toString() ?? '');
      this.getWindchillF.setValue(result?.current?.windchill_f.toString() ?? '');
      this.getHeatindexC.setValue(result?.current?.heatindex_c.toString() ?? '');
      this.getHeatindexF.setValue(result?.current?.heatindex_f.toString() ?? '');
      this.getDewpointC.setValue(result?.current?.dewpoint_c.toString() ?? '');
      this.getDewpointF.setValue(result?.current?.dewpoint_f.toString() ?? '');
      this.getVisKm.setValue(result?.current?.vis_km.toString() ?? '');
      this.getVisMiles.setValue(result?.current?.vis_miles.toString() ?? '');
      this.getUV.setValue(result?.current?.uv.toString() ?? '');
      this.getGustMph.setValue(result?.current?.gust_mph.toString() ?? '');
      this.getGustkph.setValue(result?.current?.gust_kph.toString() ?? '');
      this.getWillItRain.setValue(result?.current.will_it_rain.toString() ?? '');
      this.getChanceOfRain.setValue(result?.current?.chance_of_rain.toString() ?? '');
      this.getWillItSnow.setValue(result?.current?.will_it_snow.toString() ?? '');
      this.getChanceOfSnow.setValue(result?.current?.chance_of_snow.toString() ?? '');
      this.getWetbulbC.setValue(result?.current?.wetbulb_c.toString() ?? '');
      this.getWetbulbF.setValue(result?.current?.wetbulb_f.toString() ?? '');
      this.getShortRad.setValue(result?.current?.short_rad.toString() ?? '');
      this.getDiffRad.setValue(result?.current?.diff_rad.toString() ?? '');
      this.getDni.setValue(result?.current?.dni.toString() ?? '');
      this.getGti.setValue(result?.current?.gti.toString() ?? '');
    } catch (e: unknown) {
      if (e instanceof HttpErrorResponse) {
        console.error('HTTP error:', e.status, e.error?.detail ?? e.message);
      } else if (e instanceof Error) {
        console.error('Error:', e.message);
      } else {
        console.error('Unexpected error:', e);
      }
    }
  }

  protected readonly Number = Number;
}
