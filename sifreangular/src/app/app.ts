import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [CommonModule]
})
export class App {
  length: number = 0;
  password: string = "";
  includeLetters: boolean = false
  includeNumbers: boolean = false;
  includeSymbols: boolean = false;

  modifyLength(value: string) {
    console.log("şifre uzunluğu:" + value);
    const parsedValue = parseInt(value);
    if (!isNaN(parsedValue)) {
      this.length = parsedValue;
    }
  }
  modifyLetters() {
    this.includeLetters = !this.includeLetters;
  }
  modifyNumbers() {
    this.includeNumbers = !this.includeNumbers;
  }
  modifySymbols() {
    this.includeSymbols = !this.includeSymbols;
  }
  buttonClick() {
    const numbers = "1234567890"
    const letters = "abcdefghijklmnopqrstuvwyz"
    const symbols = "!@#$%^&*()"
    console.log("Event binding i öğreniyoruz");
    console.log(`degerlerim:
      Letters: ${this.includeLetters} 
      Numbers: ${this.includeNumbers} 
      Symbols: ${this.includeSymbols}`)
    let validChars = '';
    if (this.includeNumbers) {
      validChars += numbers;
    }
    if (this.includeLetters) {
      validChars += letters;
    }
    if (this.includeSymbols) {
      validChars += symbols;
    }
    let generatedPassword = '';
    for (let i = 0; i < this.length; i++) {
      const index = Math.floor(Math.random() * validChars.length);
      generatedPassword += validChars[index];
    }
    this.password = generatedPassword;


  }
}

