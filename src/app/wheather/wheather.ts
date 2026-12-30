import { Component, inject, DestroyRef, OnInit, ElementRef, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WeatherService } from '../rest/service/weather-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import {BelgiumPostalCodeResponse} from "../rest/dto/belgium-postal/BelgiumPostalCodeResponse"
import { BelgiumMunicipalityService } from '../rest/service/belgium-municipality-service';
import { MunicipalityFilterParams } from '../rest/dto/belgium-postal/MunicipalityFilterParams'
import { DecimalPipe } from '@angular/common';


@Component({
  selector: 'app-wheather',
  standalone: true,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatTooltipModule,
    MatSelectModule,
    FormsModule,
    DecimalPipe,
  ],
  templateUrl: './wheather.html',
  styleUrl: './wheather.css',
})
export class Wheather implements OnInit {
  private readonly weatherService = inject(WeatherService);
  private readonly belgiumMunicipalityService = inject(BelgiumMunicipalityService);

  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('municipalitySearchInput')
  private readonly municipalitySearchInput?: ElementRef<HTMLInputElement>;

  selectedGemeente: string = '';
  municipalityFilterCtrl = new FormControl('', { nonNullable: true });
  filteredMunicipalities: BelgiumPostalCodeResponse['results'] = [];

  belgiumPostalCodeResponse: BelgiumPostalCodeResponse = {
    total_count: 0,
    results: [],
  };

  form = new FormGroup({
    municipalitie: new FormControl('', {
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
    municipalityPostcode: new FormControl('', { nonNullable: true }),
  });

  /**
   * Initializes the component state, loads initial weather and municipality data,
   * and sets up reactive subscriptions for postcode selection and dropdown filtering.
   *
   * Subscriptions are automatically cleaned up when the component is destroyed.
   */
  ngOnInit() {
    void this.init();
  }

  async init() {
    // Fetch initial weather data and populate the municipality dropdown list.
    await this.load();
    await this.loadMunicipality();

    // Sync the municipality text field and reload weather when a dropdown postcode is chosen.
    this.getMunicipalityPostcode.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((postcode) => {
        const selected = this.belgiumPostalCodeResponse.results.find(
          (item) => item.postcode === postcode,
        );
        if (selected) {
          this.selectedGemeente = selected.mun_name_nl;
          // Suppress valueChanges on `municipalitie` to avoid redundant/looping updates.
          this.getMunicipalitie.setValue(selected.mun_name_nl, { emitEvent: false });
          void this.load();
        }
      });

    // Filter the municipality options case-insensitively by Dutch name or postal code.
    this.municipalityFilterCtrl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((search) => {
        const term = (search ?? '').trim().toLowerCase();
        if (!term) {
          this.filteredMunicipalities = [...this.belgiumPostalCodeResponse.results];
          return;
        }

        this.filteredMunicipalities = this.belgiumPostalCodeResponse.results.filter((item) => {
          const name = (item.mun_name_nl ?? '').toLowerCase();
          const code = String(item.postcode ?? '').toLowerCase();
          return name.includes(term) || code.includes(term);
        });
      });
  }

  //region getters for formcontrol
  get getMunicipalitie(): FormControl<string> {
    return this.form.controls.municipalitie;
  }
  get getMunicipalityPostcode(): FormControl<string> {
    return this.form.controls.municipalityPostcode;
  }

  //endregion

  /**
   * Loads Belgian municipality postal code records, filters out entries without a
   * Dutch municipality name, sorts them alphabetically using Belgian Dutch collation,
   * and updates both the master and filtered dropdown lists.
   *
   * @returns A promise that resolves once the municipality lists are populated.
   */
  async loadMunicipality() {
    // Request all municipalities without applying province, code, or name filters.
    const municipalityFilterParams: MunicipalityFilterParams = {
      province: undefined, // or your form/filter values
      code: undefined,
      name: undefined,
    };

    const resultPostalCodeResponse = await firstValueFrom(
      this.belgiumMunicipalityService.getMunicipalities(municipalityFilterParams),
    );

    // Exclude null/blank Dutch names to avoid localeCompare runtime errors, then sort.
    const sortedResults = [...resultPostalCodeResponse.results]
      .filter((item) => item.mun_name_nl != null && item.mun_name_nl.trim() !== '')
      .sort((a, b) =>
        (a.mun_name_nl ?? '').localeCompare(b.mun_name_nl ?? '', 'nl-BE', {
          sensitivity: 'base',
        }),
      );

    // Preserve response metadata while replacing results with the sorted array.
    this.belgiumPostalCodeResponse = {
      ...resultPostalCodeResponse,
      results: sortedResults,
    };

    // Seed the filtered list with a shallow copy so search filtering does not mutate results.
    this.filteredMunicipalities = [...sortedResults];
  }

  /**
   * Handles side effects when the municipality select dropdown opens.
   *
   * Focuses the search input after a zero-delay timeout so the CDK overlay has
   * mounted the input element into the DOM.
   */
  onSelectOpened() {
    // Defer focus until the CDK overlay finishes rendering the input into the DOM.
    setTimeout(() => this.municipalitySearchInput?.nativeElement.focus(), 0);
  }

  /**
   * Handles side effects when the municipality select dropdown closes.
   *
   * Resets the filter control to an empty string with `emitEvent: true` so the
   * `valueChanges` subscription restores the full unfiltered municipality list
   * before the next time the dropdown opens.
   */
  onSelectClosed() {
    // Emit event so the valueChanges subscription restores the full unfiltered list.
    this.municipalityFilterCtrl.setValue('', { emitEvent: true });
  }

  async updateDataEvent() {
    this.selectedGemeente = this.getMunicipalitie.value;
    await this.load();
  }

  async load(): Promise<void> {
    try {
      if (this.selectedGemeente !== '') {
        const result = await firstValueFrom(
          this.weatherService.getCurrentWeather(this.selectedGemeente),
        );

        this.form.patchValue({
          country: result?.location?.country ?? '',
          lat: result?.location?.lat?.toString() ?? '',
          lon: result?.location?.lon?.toString() ?? '',
          timezone: result?.location?.tz_id ?? '',
          temperatureC: result?.current?.temp_c?.toString() ?? '',
          temperatureF: result?.current?.temp_f?.toString() ?? '',
          isDay: result?.current?.is_day?.toString() ?? '',
          condition: result?.current?.condition?.text ?? '',
          windMph: result?.current?.wind_mph?.toString() ?? '',
          windKph: result?.current?.wind_kph?.toString() ?? '',
          windDegree: result?.current?.wind_degree?.toString() ?? '',
          windDir: result?.current?.wind_dir?.toString() ?? '',
          pressureMb: result?.current?.pressure_mb?.toString() ?? '',
          pressureIn: result?.current?.pressure_in?.toString() ?? '',
          precipMM: result?.current?.precip_mm?.toString() ?? '',
          precipIn: result?.current?.precip_in?.toString() ?? '',
          humidity: result?.current?.humidity?.toString() ?? '',
          cloud: result?.current?.cloud?.toString() ?? '',
          feelslikeC: result?.current?.feelslike_c?.toString() ?? '',
          feelslikeF: result?.current?.feelslike_f?.toString() ?? '',
          windchillC: result?.current?.windchill_c?.toString() ?? '',
          windchillF: result?.current?.windchill_f?.toString() ?? '',
          heatindexC: result?.current?.heatindex_c?.toString() ?? '',
          heatindexF: result?.current?.heatindex_f?.toString() ?? '',
          dewpointC: result?.current?.dewpoint_c?.toString() ?? '',
          dewpointF: result?.current?.dewpoint_f?.toString() ?? '',
          visKm: result?.current?.vis_km?.toString() ?? '',
          visMiles: result?.current?.vis_miles?.toString() ?? '',
          uv: result?.current?.uv?.toString() ?? '',
          gustkph: result?.current?.gust_kph?.toString() ?? '',
          gustMph: result?.current?.gust_mph?.toString() ?? '',
          willItRain: result?.current?.will_it_rain?.toString() ?? '',
          chanceOfRain: result?.current?.chance_of_rain?.toString() ?? '',
          willItSnow: result?.current?.will_it_snow?.toString() ?? '',
          chanceOfSnow: result?.current?.chance_of_snow?.toString() ?? '',
          wetbulbC: result?.current?.wetbulb_c?.toString() ?? '',
          wetbulbF: result?.current?.wetbulb_f?.toString() ?? '',
          shortRad: result?.current?.short_rad?.toString() ?? '',
          diffRad: result?.current?.diff_rad?.toString() ?? '',
          dni: result?.current?.dni?.toString() ?? '',
          gti: result?.current?.gti?.toString() ?? '',
        });
      }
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
