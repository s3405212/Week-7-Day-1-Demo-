import React from 'react';
import renderer, { act } from 'react-test-renderer';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    const component = renderer.create(<MyComponent />);
    expect(component.root.findByType('input')).toBeDefined();
  });

  it('should render initial layout', () => {
    const component = renderer.create(<MyComponent />);
    expect(component.toJSON()).toMatchSnapshot();
  });

  it('should create an entry in component state', () => {
    const component = renderer.create(<MyComponent />);
    const input = component.root.findByType('input');

    act(() => {
      input.props.onChange({
        target: {
          name: 'myName',
          value: 'myValue'
        }
      });
    });

    expect(component.getInstance().state.input).toBeDefined();
  });

  it('should create an entry in component state with the event value', () => {
    const component = renderer.create(<MyComponent />);
    const input = component.root.findByType('input');

    act(() => {
      input.props.onChange({
        target: {
          name: 'myName',
          value: 'myValue'
        }
      });
    });

    expect(component.getInstance().state.input).toEqual('myValue');
  });
});
