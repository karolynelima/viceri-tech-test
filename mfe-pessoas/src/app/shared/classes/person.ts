import { IEscola } from "./escolas";

export class Person{
id!:number;
nome!:string;
nomeSocial!:string;
cpf!:string;
escola!:IEscola;
email!:string;
telefone!:string;
celular!:string;
endereco!:string
cidade!:string;
cerp!:string;
estado!:string;
pais!:string

constructor(){

}

map(dados:Partial<Person>){

    Object.keys(dados).forEach((key)=>{

      const k = key as keyof Person;

      if(dados[k] !== null && dados[k] !== undefined){
        (this[k] as any) = dados[k];
      }

    })


    return this;
}


  getEnderecoFormatado(): string {
    const partes: string[] = [];

    const enderecoTxt = this._asTexto(this.endereco);
    if (enderecoTxt) partes.push(enderecoTxt);

    const cidadeTxt = this._asTexto(this.cidade);
    const estadoTxt = this._asTexto(this.estado);
    const cidadeEstado = [cidadeTxt, estadoTxt].filter(Boolean).join(' / ');
    if (cidadeEstado) partes.push(cidadeEstado);

    const paisTxt = this._asTexto(this.pais);
    if (paisTxt) partes.push(paisTxt);

    return partes.length ? partes.join(' - ') : '...';
  }

  get escolaName(){
    return this.escola?.nome ?? '...'
  }

  private _asTexto(valor: any): string | null {
    if (valor === null || valor === undefined) return null;
    if (typeof valor === 'string' || typeof valor === 'number') return String(valor);
    if (typeof valor === 'object') {
      const chaves = ['label', 'nome', 'name', 'descricao', 'description', 'title', 'cidade', 'municipio', 'uf', 'sigla', 'value'];
      for (const k of chaves) {
        const v = (valor as any)[k];
        if (typeof v === 'string' || typeof v === 'number') return String(v);
      }
    }
    return null;
  }


}

