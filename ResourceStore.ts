export interface IResource {
    resourceId: number;
    title: string;
    isAvailable: boolean;
}

export type ResourceMeta = [string, number];

export class LibraryItem implements IResource {
    constructor(
        public resourceId: number, 
        public title: string, 
        public isAvailable: boolean
    ) {}

    getDetails(): void {
        console.log(`ID: ${this.resourceId}, Title: ${this.title}, Available: ${this.isAvailable}`);
    }
}

export class DigitalResearchPaper extends LibraryItem {
    constructor(
        resourceId: number, 
        title: string, 
        isAvailable: boolean, 
        public downloadLink: string
    ) {
        super(resourceId, title, isAvailable);
    }

    override getDetails(): void {
        super.getDetails();
        console.log(`Download: ${this.downloadLink}`);
    }
}

export function countAvailableItems(items: IResource[]): number {
    return items.filter(item => item.isAvailable).length;
}