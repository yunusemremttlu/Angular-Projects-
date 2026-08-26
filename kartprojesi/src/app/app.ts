import { Component, signal } from '@angular/core';
import { Card } from "./card/card";

@Component({
  imports: [Card],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angularproje');
  gonderiler = [
    { title: "bebek sahilde yürüyüş", imageUrl: "bebek.png", username: "yns.emrew", content: "Sahilde yuruyus yaptim" },
    { title: "Cumalıkızık gezisi", imageUrl: "cumalikizik.png", username: "ynsemrew", content: "Cumalıkızığı gezdim" },
    { title: "Gece ortaköy manzarası", imageUrl: "ortaköy.png", username: "mttluyunus", content: "Gece vakti ortaköyde oturdum" }
  ]
}
