export interface Movie{
    id:number;
    poster_path:string;
    original_title:string;
    overview:string;
    release_date:string;
    vote_average:number;    
    runtime:number;
    rated:boolean;
    rating:number;
    average_rating:number;
    original_language:string;
    genres:string[];
    cast:string[];
}