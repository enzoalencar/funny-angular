import { ChangeDetectionStrategy, Component, ElementRef, Input, input, signal, viewChild } from "@angular/core";


@Component({
	selector: 'lib-show-more',
	templateUrl: './show-more.component.html',
	styleUrl: './show-more.component.scss',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'[class.expanded]': 'isExpanded()',
		'[style.--collapsedHeight]': 'collapsedHeight()',
		'[style.--expandedHeight]': 'expandedHeight()'
	}
})

export class ShowMoreComponent {
	collapsedHeight = input('50px');
	protected isExpanded = signal(false);
	protected container = viewChild.required<ElementRef>('container');
	protected expandedHeight = signal<string | null>(null);

	protected toggle() {
		this.isExpanded.update(o => !o);
		this.expandedHeight.set(
			this.isExpanded()
				? `${this.container().nativeElement.scrollHeight}px`
				: null
		)
	}
}