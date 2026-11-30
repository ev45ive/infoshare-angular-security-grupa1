import { Component } from '@angular/core';

@Component({
  template: `
    <div>
      <h1 class="text-2xl">Tabelka</h1>

      <style>
        td {
          padding: 0.25rem;
          border: 1px solid hotpink;
        }
      </style>

      <span
        ><div>
          <a><button>test</button></a>
        </div></span
      >

      <table>
        <tr>
          <td>01</td>
          <td>02</td>
          <td>03</td>
        </tr>
        <tr>
          <td>01</td>
          <td>02</td>
          <td>03</td>
        </tr>
        <tr>
          <td>01</td>
          <td>02</td>
          <td>03</td>
        </tr>
        <tfoot>
          <tr>
            <td>03</td>
          </tr>
        </tfoot>
      </table>
    </div>
  `,
})
export class TableExample {}
