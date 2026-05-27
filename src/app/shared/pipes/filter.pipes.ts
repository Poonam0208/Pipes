import { Pipe, PipeTransform } from "@angular/core";
import { Ipyear } from "../models/players";


@Pipe({
    name : 'filterPlayer'
})

export class FilterPipe implements PipeTransform{
transform(value: Ipyear[], searchValue: string): Ipyear[] {

  if (searchValue) {
    let filteredArr = value.filter(p => {
      return p.team.toLowerCase().includes(searchValue.toLowerCase())
    })

    return filteredArr;
  }
  return value;
}

}