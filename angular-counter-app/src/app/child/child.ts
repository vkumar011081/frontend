import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child implements OnChanges{

  @Input() items: any[] = [];
  @Input() titleChange: string = "";

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Changes detected in Child component:', changes);
    if(changes['items']) {
      console.log('Updated items:', changes['items']);
    }

    if(changes['titleChange']) {
      console.log('Title changed to:', changes['titleChange'].currentValue);
    }
  }
}
