import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'E-CommerceProductReviewForm_second';
  @ViewChild('reviewForm') reviewForm! : NgForm

  onSubmit(){
    if(this.reviewForm.invalid){
      this.reviewForm.control.markAllAsTouched()
    }else{
      this.reviewForm.reset()
      alert(`The form is valid now save the data...`)
    }
  }
}
