import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Storage } from '../services/storage';

@Component({
  selector: 'app-formulario',
  standalone: false,
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit  {
  form!: FormGroup;
  destinos: string[] = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  constructor(private storage: Storage) { 
    this.form = new FormGroup ({
      destinos: new FormControl (null, [Validators.required]),
      dataIda: new FormControl (null, [Validators.required]),
      dataVolta: new FormControl (null, [Validators.required]),
      passageiros: new FormControl (null, [Validators.required, Validators.min(1), Validators.max(5)]),
      email: new FormControl(null,[Validators.required, Validators.email]),

})
}
ngOnInit(): void {
    const storedReserva = this.storage.getSessionStorage('reserva')
    if (storedReserva) {
      this.form.setValue(storedReserva);
    }
  }



onSubmit() {
  const dadosFormulario = this.form.value
  this.storage.setSessionStorage('localStorage', dadosFormulario)
  if (this.form.valid)
    console.log(this.form.value);
  else
    this.form.markAllAsTouched();
}
}