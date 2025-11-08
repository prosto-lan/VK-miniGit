import { FC } from 'react';
import { NavIdProps, Panel, PanelHeader, PanelHeaderBack, Placeholder } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

import {

  Header,
  Button,
  Group,

  Div,

  Select,
  Input

} from '@vkontakte/vkui';
export const Persik: FC<NavIdProps> = ({ id }) => {
  const routeNavigator = useRouteNavigator();

  return (
    <Panel id={id}>
      <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
        Persik
      </PanelHeader>
      <Placeholder>
      
        <Group header={<Header size="s" >Navigation Example</Header>}>
                <Div>
                  <Select
                     defaultValue="2"
                      options={[
                        { value: '1', label: 'Опция 1' },
                        { value: '2', label: 'Опция 2' },
                        { value: '3', label: 'Опция 3' },
                      ]}
                   />
                  <Input name="input" placeholder="Введите текст" />
                  <Button  align="center" size="l" appearance="overlay" mode="primary" onClick={() => routeNavigator.push('persik')}>
                  Играть
                  </Button>
                </Div>
              </Group>
      </Placeholder>
    </Panel>
  );
};
