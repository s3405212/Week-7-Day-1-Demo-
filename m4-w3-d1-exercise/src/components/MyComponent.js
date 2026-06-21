import React from 'react';

export default class MyComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      input: ''
    };
  }

  render() {
    return (
      <div>
        <input
          type="text"
          onChange={(event) => {
            this.setState({ input: event.target.value });
          }}
        />
      </div>
    );
  }
}
