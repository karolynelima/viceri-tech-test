import { Injectable } from '@angular/core';
import { Person } from './classes/person';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PeopleSharedService {
  private initialPeopleList: Person[] = [];
  private initialPerson: Person = new Person();

  private state$ = new BehaviorSubject(this.initialPerson);
  private peopleList$ = new BehaviorSubject(this.initialPeopleList);

  public getPeopleListState() {
    return this.peopleList$.asObservable();
  }

  public getState(): Observable<Person> {
    return this.state$.asObservable();
  }

  public setPeopleListState(value?: Partial<Person>) {
    const person = this.state$.getValue();
    if (value) {
      person.map(value);
    }

    person.id = this.initialPeopleList.length;

    this.initialPeopleList = [...this.initialPeopleList, person];
    this.peopleList$.next(this.initialPeopleList);
    this.state$.next(new Person());

    this.savePeopleToStorage();
    this.persistFull(this.initialPeopleList);
  }

  private savePeopleToStorage() {
    const simplified = this.initialPeopleList.map((p) => ({
      nome: p.nome,
      escola: p.escola,
    }));
    localStorage.setItem('peopleList', JSON.stringify(simplified));
  }

  public setState(value: Partial<Person>) {
    const person = new Person();
    person.map(this.state$.getValue());
    person.map(value);
    this.state$.next(person);
  }

  constructor() {
    // Load from storage or seed
    const stored = localStorage.getItem('peopleList_full');
    if (stored) {
      try {
        const parsed: Person[] = JSON.parse(stored);
        this.initialPeopleList = parsed.map((p) => new Person().map(p));
      } catch {
        this.initialPeopleList = this.seedMockPeople();
      }
    } else {
      this.initialPeopleList = this.seedMockPeople();
    }
    this.peopleList$.next(this.initialPeopleList);
  }

  deleteById(id: number) {
    this.initialPeopleList = this.initialPeopleList.filter((p) => p.id !== id);
    this.peopleList$.next(this.initialPeopleList);
    this.savePeopleToStorage();
    this.persistFull(this.initialPeopleList);
  }

  private seedMockPeople(): Person[] {
    const schools = [
      { id: 1, nome: 'Escola 1' },
      { id: 2, nome: 'Escola 2' },
      { id: 3, nome: 'Escola 3' },
    ];
    const list: Person[] = [];
    for (let i = 1; i <= 12; i++) {
      const p = new Person().map({
        id: i,
        nome: `John Doe ${i}`,
        nomeSocial: i % 2 === 0 ? `JD ${i}` : '',
        cpf: `111.111.111-${(10 + i).toString().padStart(2, '0')}`,
        email: `john${i}@email.com`,
        escola: schools[i % schools.length] as any,
        endereco: `Rua ${i}, 123`,
        cidade: 'Cidade',
        estado: 'Estado',
        pais: 'Brasil',
      });
      list.push(p);
    }
    this.persistFull(list);
    return list;
  }

  private persistFull(list: Person[]) {
    localStorage.setItem('peopleList_full', JSON.stringify(list));
  }
}

export interface IAgendaConfig {
  date: Date;
  week: number;
}
