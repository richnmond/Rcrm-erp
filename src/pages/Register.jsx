import { useSelector, useDispatch } from 'react-redux';
import { Form, Button, Result } from 'antd';
import useLanguage from '@/locale/useLanguage';
import { register } from '@/redux/auth/actions';
import { selectAuth } from '@/redux/auth/selectors';
import RegisterForm from '@/forms/RegisterForm';
import Loading from '@/components/Loading';
import AuthModule from '@/modules/AuthModule';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const translate = useLanguage();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading, isSuccess } = useSelector(selectAuth);

  const onFinish = (values) => {
    dispatch(register({ registerData: values }));
  };

  const FormContainer = () => {
    return (
      <Loading isLoading={isLoading}>
        <Form
          layout="vertical"
          name="normal_register"
          className="login-form"
          initialValues={{}}
          onFinish={onFinish}
        >
          <RegisterForm />
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
              loading={isLoading}
              size="large"
            >
              {translate('Register')}
            </Button>
            {translate('Or')} <a href="/login"> {translate('already have account Login')} </a>
          </Form.Item>
        </Form>
      </Loading>
    );
  };

  if (!isSuccess) {
    return <AuthModule authContent={<FormContainer />} AUTH_TITLE="Register" isForRegistre />;
  }

  return (
    <Result
      status="success"
      title={translate('Register Now')}
      subTitle={translate('Your account has been created. You can now login.')}
      style={{ maxWidth: '450px', margin: 'auto' }}
      extra={
        <Button
          type="primary"
          onClick={() => {
            navigate('/login');
          }}
        >
          {translate('Login')}
        </Button>
      }
    />
  );
};

export default RegisterPage;
