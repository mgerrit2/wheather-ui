import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption } from '@angular/material/core';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { BelgiumMunicipalityService } from '../rest/service/belgium-municipality-service';
import { BelgiumPostalCodeResponse } from '../rest/dto/belgium-postal/BelgiumPostalCodeResponse';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MunicipalityFilterParams } from '../rest/dto/belgium-postal/MunicipalityFilterParams';
import { firstValueFrom } from 'rxjs';
import { WbgtApiService } from '../rest/service/wbgt-api-service';
import { WbgtParameterDTO } from '../rest/dto/wbgt/WbgtParameterDTO';
import { HttpErrorResponse } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { RiskTier } from '../enumerate/RiskTier';

@Component({
  selector: 'app-wbgt',
  standalone: true,
  imports: [
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
    DecimalPipe,
  ],
  templateUrl: './wbgt.html',
  styleUrl: './wbgt.css',
})
export class Wbgt implements OnInit {
  private readonly belgiumMunicipalityService = inject(BelgiumMunicipalityService);
  private readonly wbgtApiSv = inject(WbgtApiService);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('municipalitySearchInput')
  private municipalitySearchInput?: ElementRef<HTMLInputElement>;

  protected readonly flagColor = signal<string>('');

  selectedGemeente: string = '';
  municipalityFilterCtrl = new FormControl('', { nonNullable: true });

  filteredMunicipalities: BelgiumPostalCodeResponse['results'] = [];

  currentImageUrl: string = '';

  belgiumPostalCodeResponse: BelgiumPostalCodeResponse = {
    total_count: 0,
    results: [],
  };

  form = new FormGroup({
    municipalitie: new FormControl('diepenbeek', {
      nonNullable: true,
      validators: [Validators.minLength(2), Validators.maxLength(100)],
    }),
    municipalityPostcode: new FormControl('', { nonNullable: true }),
    temperature: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    typeOfWork: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    riskAssessment: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    flagColor: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
    operationalActionPlan: new FormControl({ value: '', disabled: true }, { nonNullable: true }),
  });

  /**
   * Initializes the component state, loads initial weather and municipality data,
   * and sets up reactive subscriptions for postcode selection and dropdown filtering.
   *
   * Subscriptions are automatically cleaned up when the component is destroyed.
   */
  async ngOnInit() {
    // Fetch initial weather data and populate the municipality dropdown list.
    //await this.load();
    await this.loadMunicipality();

    // Sync the municipality text field and reload weather when a dropdown postcode is chosen.
    this.form.controls.municipalityPostcode.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(async (postcode) => {
        const selected = this.belgiumPostalCodeResponse.results.find(
          (item) => item.postcode === postcode,
        );
        if (selected) {
          this.selectedGemeente = selected.mun_name_nl;
          // Suppress valueChanges on `municipalitie` to avoid redundant/looping updates.
          this.form.controls.municipalitie.setValue(selected.mun_name_nl, { emitEvent: false });
          await this.load();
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

  async load() {
    try {
      const wbgtParameterDTO: WbgtParameterDTO = {
        city: this.form.controls.municipalitie.value,
        metZon: false,
      };

      const result = await firstValueFrom(this.wbgtApiSv.calculate(wbgtParameterDTO));

      this.flagColor.set(result?.flag_color);

      this.form.patchValue({
        temperature: result?.temperature?.toString() ?? '',
        typeOfWork: result?.type_of_work ?? '',
        riskAssessment: result?.risk_assessment ?? '',
        flagColor: result?.flag_color ?? '',
        operationalActionPlan: result.Operational_Action_Plan ?? '',
      });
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

  /**
   * Loads Belgian municipality postal code records, filters out entries without a
   * Dutch municipality name, sorts them alphabetically using Belgian Dutch collation,
   * and updates both the master and filtered dropdown lists.
   *
   * @returns A promise that resolves once the municipality lists are populated.
   */
  async loadMunicipality() {
    try {
      // Request all municipalities without applying province, code, or name filters.
      const municipalityFilterParams: MunicipalityFilterParams = {
        province: undefined, // or your form/filter values
        code: undefined,
        name: undefined,
      };

      const resultPostalCodeResponse = await firstValueFrom(
        this.belgiumMunicipalityService.getMunicipalities(municipalityFilterParams),
      );

      const rawResults = Array.isArray(resultPostalCodeResponse?.results)
        ? resultPostalCodeResponse.results
        : [];

      // Exclude null/blank Dutch names to avoid localeCompare runtime errors, then sort.
      const sortedResults = [...rawResults]
        .filter((item) => typeof item?.mun_name_nl === 'string' && item.mun_name_nl.trim() !== '')
        .sort((a, b) =>
          a.mun_name_nl.localeCompare(b.mun_name_nl, 'nl-BE', {
            sensitivity: 'base',
          }),
        );

      // Preserve response metadata while replacing results with the sorted array.
      this.belgiumPostalCodeResponse = {
        ...(resultPostalCodeResponse ?? { total_count: sortedResults.length, results: [] }),
        total_count: sortedResults.length,
        results: sortedResults,
      };

      // Seed the filtered list with a shallow copy so search filtering does not mutate results.
      this.filteredMunicipalities = [...sortedResults];
    } catch (e: unknown) {
      console.error('Failed to load municipalities:', e);
      this.belgiumPostalCodeResponse = { total_count: 0, results: [] };
      this.filteredMunicipalities = [];
    }
  }

  async updateDataEvent() {
    //this.selectedGemeente = this.getMunicipalitie.value;

    await this.load();
  }

  /**
   * Handles open/close state changes for the municipality select dropdown.
   * Automatically focuses the search input when opened, and resets the filter
   * when closed so the full list is available on the next open.
   *
   * @param opened `true` when the dropdown panel opens; `false` when it closes.
   */
  onSelectOpenedChange(opened: boolean) {
    if (opened) {
      // Defer focus until the CDK overlay finishes rendering the input into the DOM.
      setTimeout(() => this.municipalitySearchInput?.nativeElement.focus(), 0);
    } else {
      // Emit event so the valueChanges subscription restores the full unfiltered list.
      this.municipalityFilterCtrl.setValue('', { emitEvent: true });
    }
  }

  protected workerSrc(): string {
    switch (this.flagColor()) {
      case 'green':
        return 'work-men-images/worker-or-workman-green.png';
      case 'white':
        return 'work-men-images/worker-or-workman-white.png';
      case 'orange':
        return 'work-men-images/worker-or-workman-orange.png';
      case 'red':
        return 'work-men-images/worker-or-workman-red.png';
      case 'red-pulsing':
        return 'work-men-images/worker-or-workman-red-pulsing.png';
      default:
        return '';
    }
  }
}
