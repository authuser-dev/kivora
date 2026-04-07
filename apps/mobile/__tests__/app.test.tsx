import {render} from '@testing-library/react-native';
import App from '../app/index';

describe('App component', () => {
	it('renders correctly', () => {
		const {getByText} = render(<App />);
		expect(getByText('React Native with Tailwind')).toBeDefined();
	});
});
