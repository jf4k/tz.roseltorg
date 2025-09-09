import { useCallback, useEffect } from 'react';
import { App, Layout, Spin } from 'antd';
import Tools from '@blocks/tools';
import Welcome from '@blocks/welcome';
import Loading from '@blocks/loading';
import Content from '@blocks/content';
import Controls from '@blocks/controls';
import { useStore } from '@store';
import Toggles, { useToggle } from '@toggles';
import Boundary from '@ui/boundary';

function Main() {
  const { loading, initialized, current, content, dispatch } = useStore();
  const creationButton = useToggle('creation_button');
  const welcomeTips = useToggle('welcome_tips');

  useEffect(() => {
    dispatch({ type: 'init' });
  }, []);

  const render = () => {
    if (!initialized) return <Spin className='m-auto' />;
    if (loading) return <Loading className='pt-100px' />;

    if (current && content) {
      return (
        <Content
          content={content}
          onChange={(payload) => dispatch({ type: 'update_record', payload })}
          key={current}
          children={<Controls />}
          className='pt-100px'
        />
      );
    }

    return (
      <Welcome
        onSubmit={(payload) => dispatch({ type: 'send_message', payload })}
        showTips={welcomeTips}
      />
    );
  };

  const handleRetry = useCallback(() => {
    window.location.reload();
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: 'reset' });
    window.location.reload();
  }, []);

  return (
    <Boundary onRetry={handleRetry} onReset={handleReset}>
      <App>
        <Layout className='min-h-screen overflow-auto mx-auto bg-white scrollbar-hidden'>
          <Tools
            cancelable={loading}
            initialized={initialized}
            className='fixed top-0 left-0 right-0 h-60px'
            creationButton={creationButton}
          />

          <Layout.Content className='full flex flex-col scrollbar-hidden'>
            <Boundary onRetry={handleRetry} onReset={handleReset}>
              {render()}
            </Boundary>
          </Layout.Content>
        </Layout>

        <Toggles hotkey='ctrl+shift+q' />
      </App>
    </Boundary>
  );
}

export default Main;
