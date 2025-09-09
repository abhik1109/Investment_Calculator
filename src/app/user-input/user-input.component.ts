import { Component, EventEmitter, output, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: false,
  //imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  constructor(private investmentService: InvestmentService){
    
  }

  enteredInitialInvestment=signal('0');
  enteredAnnualInvestment=signal('0');
  enteredExpectedReturnRate=signal('5');
  enteredDuration=signal('10');
  //@Output() calculate=new EventEmitter<InvestmentInput>();
//calculate=output<InvestmentInput>();
  onSubmit(){
    this.investmentService.CalculateInvestmentResults({
      initialInvestment:+this.enteredInitialInvestment(),
      annualInvestment:+this.enteredAnnualInvestment(),
      expectedReturn:+this.enteredExpectedReturnRate(),
      duration:+this.enteredDuration()
    });
    
    console.log(this.enteredInitialInvestment);
    console.log(this.enteredAnnualInvestment);
    console.log(this.enteredExpectedReturnRate);
    console.log(this.enteredDuration);
    console.log("Form Submitted...");
    this.enteredInitialInvestment=signal('0');
  this.enteredAnnualInvestment=signal('0');
  this.enteredExpectedReturnRate=signal('5');
  this.enteredDuration=signal('10');
  }
}
