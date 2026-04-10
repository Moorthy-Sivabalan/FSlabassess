export class LibraryItem {
    resourceId;
    title;
    isAvailable;
    constructor(resourceId, title, isAvailable) {
        this.resourceId = resourceId;
        this.title = title;
        this.isAvailable = isAvailable;
    }
    getDetails() {
        console.log(`ID: ${this.resourceId}, Title: ${this.title}, Available: ${this.isAvailable}`);
    }
}
export class DigitalResearchPaper extends LibraryItem {
    downloadLink;
    constructor(resourceId, title, isAvailable, downloadLink) {
        super(resourceId, title, isAvailable);
        this.downloadLink = downloadLink;
    }
    getDetails() {
        super.getDetails();
        console.log(`Download: ${this.downloadLink}`);
    }
}
export function countAvailableItems(items) {
    return items.filter(item => item.isAvailable).length;
}
