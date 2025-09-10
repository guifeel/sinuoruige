'use client';
import Rating from 'react-rating';
import { useFormik } from 'formik';
import { shop_details_schema } from './validation-schema';
import ErrorMsg from './error-msg';

export default function ShopDetailsForm() {
  // 提交表单
  const handleOnSubmit = (values, { resetForm }) => {
    alert(`${values.name + "\n" + values.email + "\n" + values.comment}`);
    resetForm()
  }

  // 表单管理
  const { handleChange, handleSubmit, handleBlur, errors, values, touched } = useFormik({
    initialValues: { name: '', email: '', comment: '' },
    validationSchema: shop_details_schema,
    onSubmit: handleOnSubmit,
  })

  return (
    <form onSubmit={handleSubmit} id="review-form" name="review_form" className="review-form">
      <h3>发表评价</h3>
      <div className="row clearfix">
        <div className="col-md-6">
          <div className="form-group">
            <input
              type="text"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              name="name"
              id="name"
              className="form-control"
              placeholder="您的姓名"
              required
            />
            {touched.name && <ErrorMsg error={errors.name} />}
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <input
              type="email"
              name="email"
              id="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="form-control"
              placeholder="电子邮箱"
              required
            />
            {touched.email && <ErrorMsg error={errors.email} />}
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-group">
            <textarea
              name="comment"
              id="comment"
              className="form-control"
              rows="5"
              placeholder="请输入您的评价内容…"
              required
              value={values.comment}
              onChange={handleChange}
              onBlur={handleBlur}
            ></textarea>
            {touched.comment && <ErrorMsg error={errors.comment} />}
          </div>
        </div>
        <div className="col-md-6">
          <div className="your-rating mb-20 d-flex align-items-center">
            <h6 className="mb-0 mr-15">您的评分:</h6>
            <div className="rating" id="your-rating">
              <Rating
                fullSymbol="fas fa-star"
                emptySymbol="far fa-star"
              />
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group text-start text-md-end mb-0">
            <input id="form_botcheck" name="form_botcheck" className="form-control" type="hidden" />
            <button className="theme-btn br-30" type="submit" data-loading-text="请稍候...">
              提交评价 <i className="fas fa-angle-double-right"></i>
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
