import { Component, OnInit } from '@angular/core';
import { SeriesService } from '../series.service';
import { Serie } from '../serie.model';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html'
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  loading = true;
  error: string | null = null;
  selected: Serie | null = null;

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe({
      next: (data) => { this.series = data; this.loading = false; },
      error: (err) => { this.error = err?.message || 'Error fetching series'; this.loading = false; }
    });
  }

  get averageSeasons(): number {
    if (!this.series || this.series.length === 0) {
      return 0;
    }
    const sum = this.series.reduce((acc, s) => acc + (s.seasons || 0), 0);
    return Math.round(sum / this.series.length);
  }

  selectSerie(s: Serie) {
    this.selected = s;
    
    console.log('Selected serie', s);
  }
}
