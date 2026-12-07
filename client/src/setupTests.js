import { cleanup } from './testUtils';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
afterEach(cleanup);
