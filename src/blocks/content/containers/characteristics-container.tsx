import { Fragment, type Dispatch } from 'react';
import { Divider } from 'antd';
import { ServicesContainer } from './services-container';
import { Characteristics } from '../components/characteristics';
import type { ICharacteristic } from '@api';
import type { ReducerAction } from '../reducer/types';

type Props = {
  characteristics: ICharacteristic[];
  dispatch: Dispatch<ReducerAction>;
};

export function CharacteristicsContainer({ characteristics, dispatch }: Props) {
  return characteristics.map((characteristic, index) => {
    const id = characteristic.item_id;
    const services = characteristic.services;
    const isLast = index === characteristics.length - 1;

    const showDivider = services && isLast;

    const handleChange = (characteristic: ICharacteristic) => {
      dispatch({
        type: 'update_characteristic',
        payload: { id, characteristic },
      });
    };

    return (
      <Fragment key={id}>
        <Characteristics id={id} characteristic={characteristic} onChange={handleChange} />

        {services && (
          <>
            <ServicesContainer
              mainData={services.main_services}
              additionalData={services.additional_services}
              dispatch={dispatch}
              tableId={id}
            />
          </>
        )}

        {showDivider && <Divider size='small' />}
      </Fragment>
    );
  });
}
