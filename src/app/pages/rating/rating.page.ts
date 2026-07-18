import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../services/suggestion.service';
import { Suggestion } from '../../models/suggestion.model';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './rating.page.html',
  styleUrls: ['./rating.page.scss'],
})
export class RatingPage implements OnInit {
  form: FormGroup;
  suggestion: Suggestion | undefined;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService,
    private toastCtrl: ToastController
  ) {
    this.form = this.fb.group({
      rating: ['', Validators.required],
      ratingComment: [''],
    });
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.suggestion = this.suggestionService.getById(id);
  }

  get f() {
    return this.form.controls;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.suggestion) {
      this.suggestionService.rate(
        this.suggestion.id,
        Number(this.form.value.rating),
        this.form.value.ratingComment
      );
    }

    const toast = await this.toastCtrl.create({
      message: 'Calificación registrada. ¡Gracias por tu opinión!',
      duration: 2000,
      color: 'success',
    });
    await toast.present();

    this.router.navigate(['/home']);
  }
}