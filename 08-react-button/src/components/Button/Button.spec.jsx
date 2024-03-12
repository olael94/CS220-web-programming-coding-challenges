// import renderer from 'react-test-renderer';
import { render } from '@testing-library/react';
import renderer from 'react-test-renderer';
import Button from './Button.jsx';
import { afterEach, describe, expect, test, vi } from 'vitest';
import fs from 'fs';
import path from 'path';

function loadCss(container, filePath) {
  const cssFileContent = fs.readFileSync(path.resolve(filePath), 'utf8');
  const style = document.createElement('style');
  style.innerHTML = cssFileContent;
  container.append(style);
}

function renderValidButton() {
  const { container, getByTestId } = render(<Button>Click me</Button>);
  // Load css
  loadCss(container, './src/index.css');
  loadCss(container, './src/components/Button/Button.css');

  return getByTestId('button');
}

afterEach(() => {
  // Restore the original console.error function after all tests
  vi.restoreAllMocks();
});

describe('Check properties', () => {
  test('Prop children is required', async () => {
    // Arrange
    let error;
    const spy = vi.spyOn(console, 'error').mockImplementation((_, __, message) => {
      error = message;
    });

    // Act
    render(<Button />);

    // Assert
    expect(spy).toHaveBeenCalled();
    expect(error).toBe('The prop `children` is marked as required in `Button`, but its value is `undefined`.');
  });
  test('Prop onClick is a function', async () => {
    // Arrange
    let error;
    const spy = vi.spyOn(console, 'error').mockImplementation((message) => {
      error = message;
    });

    // Act
    render(<Button onClick={'foo'}>Click</Button>);

    // Assert
    expect(spy).toHaveBeenCalled();
    expect(error).toBe('Warning: Expected `%s` listener to be a function, instead got a value of `%s` type.%s');
  });
});

describe('Check structure', () => {
  test('Button has correct structure', () => {
    // Arrange
    const component = renderer.create(<Button>Click</Button>);
    const testInstance = component.root;

    // Act
    const button = testInstance.findByType('button');

    // Assert
    expect(button).toBeTruthy();
  });
});

describe('Check behavior', () => {
  test('Prop onClick works', async () => {
    // Arrange: define a variable that will be set to true when the button is clicked
    let clicked = false;

    // -- render a button with onClick
    const component = renderer.create(<Button onClick={() => (clicked = true)}>Click</Button>);
    const testInstance = component.root;
    const button = testInstance.findByType('button');

    // Act: simulate click
    button.props.onClick();

    // Assert
    expect(clicked).toBe(true);
  });
});

describe('Check style', () => {
  test('Button has correct padding', () => {
    const button = renderValidButton();
    const styles = window.getComputedStyle(button);
    expect(styles.paddingTop).toBe('8px');
    expect(styles.paddingBottom).toBe('8px');
    expect(styles.paddingLeft).toBe('12px');
    expect(styles.paddingRight).toBe('12px');
    expect(styles.borderStyle).toBe('solid');
    expect(styles.borderWidth).toBe('1px');
    expect(styles.borderRadius).toBe('6px');
  });
});
