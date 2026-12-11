import type {Flow, FlowDefaults} from '@shotik/react-native';

export const flowDefaults: FlowDefaults = {
  steps: [
    {id: 'Home', cta: '✨ Change the Weather'},
    {id: 'Paywall', title: 'Magic Weather Premium'},
  ],
  paywallAfter: 'Home',
  offering: '',
};

export const stepOf = (flow: Flow, id: string) =>
  flow.steps.find(s => s.id === id) ?? flowDefaults.steps.find(s => s.id === id)!;
