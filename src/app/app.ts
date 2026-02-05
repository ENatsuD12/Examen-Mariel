import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QUIZ_DATA, Question } from './quiz-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  questions: Question[] = QUIZ_DATA;
  currentQuestionIndex: number = 0;
  
  // Variables de estado
  selectedOption: number | null = null;
  isCorrect: boolean = false;
  showFeedback: boolean = false;
  hintVisible: boolean = false;
  score: number = 0;
  quizFinished: boolean = false;

  get currentQuestion(): Question {
    return this.questions[this.currentQuestionIndex];
  }

  // Progreso en porcentaje para la barra
  get progressPercentage(): number {
    return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
  }

  toggleHint(): void {
    this.hintVisible = !this.hintVisible;
  }

  selectOption(index: number): void {
    if (this.showFeedback) return;

    this.selectedOption = index;
    this.showFeedback = true;
    
    if (index === this.currentQuestion.correctAnswer) {
      this.isCorrect = true;
      this.score++;
    } else {
      this.isCorrect = false;
    }
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.resetState();
    } else {
      this.quizFinished = true;
    }
  }

  restartQuiz(): void {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.quizFinished = false;
    this.resetState();
  }

  private resetState(): void {
    this.selectedOption = null;
    this.showFeedback = false;
    this.isCorrect = false;
    this.hintVisible = false;
  }

  // Mensaje de calificación final
  get finalMessage(): string {
    const percentage = (this.score / this.questions.length) * 100;
    if (percentage === 100) return 'Excelente. Dominio total del tema.';
    if (percentage >= 80) return 'Muy buen desempeño. Aprobado.';
    if (percentage >= 60) return 'Buen esfuerzo, pero hay áreas de mejora.';
    return 'Calificación insuficiente. Se recomienda estudiar nuevamente.';
  }
}