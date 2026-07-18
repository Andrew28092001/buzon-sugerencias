import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-new-suggestion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule], // ReactiveFormsModule es obligatorio: usamos formGroup/formControlName
  templateUrl: './new-suggestion.page.html',
  styleUrls: ['./new-suggestion.page.scss'],
})
export class NewSuggestionPage {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private toastCtrl: ToastController,
    private router: Router
  ) {
    this.form = this.fb.group({
      type: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(15)]],
      anonymous: [false],
    });
  }

  get f() {
    return this.form.controls;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.suggestionService.add(this.form.value);

    const toast = await this.toastCtrl.create({
      message: 'Registro guardado correctamente.',
      duration: 2000,
      color: 'success',
    });
    await toast.present();

    this.router.navigate(['/home']);
  }
}