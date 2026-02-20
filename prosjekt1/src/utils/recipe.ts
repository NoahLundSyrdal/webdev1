class Recipe {
  title: string;
  imageUrl: string;
  id: number;

  constructor(id: number, title: string, imageUrl: string) {
    this.id = id;
    this.title = title;
    this.imageUrl = imageUrl;
  }
}
export default Recipe;
