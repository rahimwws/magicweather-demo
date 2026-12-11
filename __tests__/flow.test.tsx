import React from 'react';
import {Text} from 'react-native';
import {create, act} from 'react-test-renderer';
import {getFlow, useFlow} from '@shotik/react-native';
import {flowDefaults} from '../src/shotik/flow';

const today = {
  steps: [
    {id: 'Home', cta: '✨ Change the Weather'},
    {id: 'Paywall', title: 'Magic Weather Premium'},
  ],
  paywallAfter: 'Home',
  offering: '',
};

test('getFlow(defaults) with config unavailable yields today\'s steps exactly', () => {
  expect(getFlow(flowDefaults)).toEqual(today);
});

test('useFlow(defaults) with config unavailable yields today\'s steps exactly', () => {
  let seen: unknown;
  const Probe = () => {
    seen = useFlow(flowDefaults);
    return <Text>probe</Text>;
  };
  act(() => {
    create(<Probe />);
  });
  expect(seen).toEqual(today);
});
