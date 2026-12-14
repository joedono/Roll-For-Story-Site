import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MarkdownModule, provideMarkdown } from 'ngx-markdown';

@Component({
  imports: [ MarkdownModule ],
  selector: 'app-glossary',
  styleUrl: './glossary.less',
  templateUrl: './glossary.html',
  providers: [ provideMarkdown() ]
})
export class Glossary implements OnInit {
  private route = inject(ActivatedRoute);
  private cdRef = inject(ChangeDetectorRef);

  playsetId: string = '';
  glossaryPath: string = '';

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.playsetId = params['playset'];
      this.glossaryPath = './assets/' + this.playsetId + '/' + this.playsetId + '.md';

      this.cdRef.detectChanges();
    });
  }
}
