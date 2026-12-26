import { Component, h } from '@stencil/core';

@Component({
  tag: 'my-input',
  formAssociated: true,
  shadow: true,
})
export class MyInput {
  render() {
    return <input />;
  }
}
