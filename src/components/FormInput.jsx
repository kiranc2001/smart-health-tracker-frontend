const FormInput = ({ field, form, label, type = 'text', as = 'input', ...props }) => (
  <div className="mb-3">
    <label className="form-label">{label}</label>
    <input
      {...field}
      type={type}
      as={as}
      className={`form-control ${form.touched[field.name] && form.errors[field.name] ? 'is-invalid' : ''}`}
      {...props}
    />
    {form.touched[field.name] && form.errors[field.name] && (
      <div className="invalid-feedback">{form.errors[field.name]}</div>
    )}
  </div>
)

export default FormInput