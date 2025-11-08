import { FC } from 'react';
import "./Home.css"
import {
  Panel,
  PanelHeader,
  Header,
  Button,
  Group,
  Cell,
  Div,
  Avatar,
  Radio,
  Select,
  Input,
  NavIdProps,
} from '@vkontakte/vkui';
import { UserInfo } from '@vkontakte/vk-bridge';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

export interface HomeProps extends NavIdProps {
  fetchedUser?: UserInfo;
}

export const Home: FC<HomeProps> = ({ id, fetchedUser }) => {
  const { photo_200, city, first_name, last_name } = { ...fetchedUser };
  const routeNavigator = useRouteNavigator();

  return (
    <Panel id={id}>
      <PanelHeader>Главная</PanelHeader>
      {fetchedUser && (
        <Group header={<Header size="s">User Data Fetched with VK Bridge</Header>}>
          <Cell before={photo_200 && <Avatar src={photo_200} />} subtitle={city?.title}>
            {`${first_name} ${last_name}`}
          </Cell>
        </Group>
      )}

      <Group
      style={{
  backgroundColor: 'red',
    backgroundImage: 'url(/src/assets/main_back.png',
    backgroundSize: 'cover',
    height:'500px',
    backgroundRepeat:'no-repeat',
   
  }}
       header={<Header size="s" ></Header>}>
        <Div 
        style={{
    border: '1px solid var(--vkui--color_separator_primary)',
    padding: '16px',
    margin: '16px 0',
   justifySelf:'center',
    width:'500px',
    borderRadius: '8px',
    backgroundColor: 'var(--vkui--color_background_secondary)',
  }}>
          <Select
             defaultValue="2"
              options={[
                { value: '1', label: 'Опция 1' },
                { value: '2', label: 'Опция 2' },
                { value: '3', label: 'Опция 3' },
              ]}
           />
          <Input name="input" placeholder="Введите текст" />
          <Radio name="pay" value="cash">
Выбор2
</Radio>
<Radio name="pay" value="card">
Выбор
</Radio>
          <Button  
          style={{
    border: '1px solid var(--vkui--color_separator_primary)',
    padding: '6px',
    margin: '6px 0',
  justifyContent:'center',
    
    borderRadius: '8px',
    backgroundColor: 'var(--vkui--color_background_secondary)',
  }}
          
          align="center" size="l" appearance="overlay" mode="primary" onClick={() => routeNavigator.push('persik')}>
          Играть
          </Button>
        </Div>
      </Group>
    </Panel>
  );
};
