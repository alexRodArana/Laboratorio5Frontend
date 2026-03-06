import React, { useState, useEffect } from 'react';
import { createEmployee, updateEmployee } from '../services/api.js';

const EmployeeForm = ({ employee, onSubmitSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    edad: '',
    correo_electronico: '',
    empresa: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (employee) {
      setFormData({
        nombre: employee.nombre || '',
        apellido_paterno: employee.apellido_paterno || '',
        apellido_materno: employee.apellido_materno || '',
        edad: employee.edad || '',
        correo_electronico: employee.correo_electronico || '',
        empresa: employee.empresa || ''
      });
    } else {
      setFormData({
        nombre: '',
        apellido_paterno: '',
        apellido_materno: '',
        edad: '',
        correo_electronico: '',
        empresa: ''
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre.trim() || !formData.apellido_paterno.trim() || !formData.correo_electronico.trim()) {
      setError('Nombre, apellido paterno y correo electrónico son obligatorios');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        edad: formData.edad === '' ? null : Number(formData.edad)
      };

      if (employee) {
        await updateEmployee(employee.id, payload);
      } else {
        await createEmployee(payload);
      }

      setFormData({
        nombre: '',
        apellido_paterno: '',
        apellido_materno: '',
        edad: '',
        correo_electronico: '',
        empresa: ''
      });

      if (onSubmitSuccess) onSubmitSuccess();
    } catch (err) {
      setError('Error al guardar el empleado');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="country-form">
      {error && <div className="error">{error}</div>}

      <div className="form-group">
        <label htmlFor="nombre">Nombre*:</label>
        <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} disabled={submitting} required />
      </div>

      <div className="form-group">
        <label htmlFor="apellido_paterno">Apellido paterno*:</label>
        <input type="text" id="apellido_paterno" name="apellido_paterno" value={formData.apellido_paterno} onChange={handleChange} disabled={submitting} required />
      </div>

      <div className="form-group">
        <label htmlFor="apellido_materno">Apellido materno:</label>
        <input type="text" id="apellido_materno" name="apellido_materno" value={formData.apellido_materno} onChange={handleChange} disabled={submitting} />
      </div>

      <div className="form-group">
        <label htmlFor="edad">Edad:</label>
        <input type="number" id="edad" name="edad" value={formData.edad} onChange={handleChange} disabled={submitting} />
      </div>

      <div className="form-group">
        <label htmlFor="correo_electronico">Correo electrónico*:</label>
        <input type="email" id="correo_electronico" name="correo_electronico" value={formData.correo_electronico} onChange={handleChange} disabled={submitting} required />
      </div>

      <div className="form-group">
        <label htmlFor="empresa">Empresa:</label>
        <input type="text" id="empresa" name="empresa" value={formData.empresa} onChange={handleChange} disabled={submitting} />
      </div>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Guardando...' : employee ? 'Actualizar' : 'Crear'}
        </button>

        {onCancel && (
          <button type="button" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default EmployeeForm;