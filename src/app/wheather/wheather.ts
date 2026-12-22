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


@Component({
  selector: 'app-wheather',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule,
    MatExpansionModule,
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
