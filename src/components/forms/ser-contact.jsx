'use client';
import { useFormik } from 'formik';
import { ser_schema } from './validation-schema';
import ErrorMsg from './error-msg';

const selectOptions = ['服务咨询', '关于我们', '联系方式', '团队支持']

const ServiceForm = () => {
  // 提交处理
  const handleOnSubmit = (values, { resetForm }) => {
    alert(`姓名: ${values.name}\n邮箱: ${values.email}\n服务: ${values.sub}\n电话: ${values.phone}`);
    resetForm()
  }

  const { handleChange, handleSubmit, handleBlur, errors, values, touched } = useFormik({
    initialValues: { name: '', email: '', sub: '', phone: '' },
    validationSchema: ser_schema,
    onSubmit: handleOnSubmit,
  })

  return (
    <form onSubmit={handleSubmit} id="contact-form" className="contact-form" name="contact-form">
      <div className="row">
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="name">姓名</label>
            <input
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              type="text"
              id="name"
              name="name"
              className="form-control"
              placeholder="请输入姓名"
            />
            {touched.name && <ErrorMsg error={errors.name} />}
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="email">邮箱</label>
            <input
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              id="email"
              name="email"
              className="form-control"
              placeholder="请输入邮箱"
            />
            {touched.email && <ErrorMsg error={errors.email} />}
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="phone">电话</label>
            <input
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              type="text"
              id="phone"
              name="phone"
              className="form-control"
              placeholder="请输入电话"
            />
            {touched.phone && <ErrorMsg error={errors.phone} />}
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="sub">需要的服务</label>
            <select
              value={values.sub}
              onChange={handleChange}
              onBlur={handleBlur}
              id="sub"
              name="sub"
              className="form-control"
            >
              <option value="">请选择</option>
              {selectOptions.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>
            {touched.sub && <ErrorMsg error={errors.sub} />}
          </div>
        </div>
        <div className="col-sm-12">
          <div className="form-group">
            <label htmlFor="comments">留言</label>
            <textarea
              name="comments"
              id="comments"
              className="form-control"
              rows={4}
              placeholder="请填写您的需求..."
            ></textarea>
          </div>
        </div>
        <div className="col-sm-12">
          <button type="submit" className="theme-btn">发送信息</button>
        </div>
      </div>
    </form>
  );
};

export default ServiceForm;
