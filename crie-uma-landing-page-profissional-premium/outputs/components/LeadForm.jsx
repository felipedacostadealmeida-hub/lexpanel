"use client";

import { useMemo, useState } from "react";
import { difficultyOptions, websiteOptions } from "../lib/leadOptions";

const initialForm = {
  fullName: "",
  email: "",
  whatsapp: "",
  firmName: "",
  cityState: "",
  hasWebsite: "",
  mainDifficulty: "",
  message: "",
  website: ""
};

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function validatePhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function validateForm(form) {
  const errors = {};

  if (form.fullName.trim().length < 3) errors.fullName = "Informe seu nome completo.";
  if (!validateEmail(form.email.trim())) errors.email = "Informe um e-mail válido.";
  if (!validatePhone(form.whatsapp)) errors.whatsapp = "Informe um WhatsApp válido com DDD.";
  if (form.firmName.trim().length < 2) errors.firmName = "Informe o nome do escritório.";
  if (form.cityState.trim().length < 3) errors.cityState = "Informe cidade e estado.";
  if (!websiteOptions.includes(form.hasWebsite)) errors.hasWebsite = "Selecione uma opção.";
  if (!difficultyOptions.includes(form.mainDifficulty)) errors.mainDifficulty = "Selecione a principal dificuldade.";
  if (form.message.trim().length < 8) errors.message = "Escreva uma mensagem com um pouco mais de contexto.";

  return errors;
}

export default function LeadForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const startedAt = useMemo(() => Date.now(), []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setFeedback("");

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrors(data.errors || {});
        setFeedback(data.message || "Não foi possível enviar agora. Tente novamente em alguns instantes.");
        setStatus("error");
        return;
      }

      setForm(initialForm);
      setErrors({});
      setFeedback("Contato enviado com sucesso. A equipe LexPanel recebeu suas informações e retornará em breve.");
      setStatus("success");
    } catch {
      setFeedback("Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.");
      setStatus("error");
    }
  };

  return (
    <form className="lead-form" onSubmit={submitForm} noValidate>
      <input
        className="hp-field"
        type="text"
        name="website"
        value={form.website}
        onChange={updateField}
        tabIndex="-1"
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="form-grid">
        <Field label="Nome completo" name="fullName" value={form.fullName} onChange={updateField} error={errors.fullName} autoComplete="name" />
        <Field label="E-mail" name="email" type="email" value={form.email} onChange={updateField} error={errors.email} autoComplete="email" />
        <Field label="WhatsApp" name="whatsapp" value={form.whatsapp} onChange={updateField} error={errors.whatsapp} autoComplete="tel" inputMode="tel" />
        <Field label="Nome do escritório" name="firmName" value={form.firmName} onChange={updateField} error={errors.firmName} autoComplete="organization" />
        <Field label="Cidade/Estado" name="cityState" value={form.cityState} onChange={updateField} error={errors.cityState} autoComplete="address-level2" />

        <div className="field-block">
          <label htmlFor="mainDifficulty">Principal dificuldade atual</label>
          <select
            id="mainDifficulty"
            name="mainDifficulty"
            value={form.mainDifficulty}
            onChange={updateField}
            aria-invalid={Boolean(errors.mainDifficulty)}
          >
            <option value="">Selecione uma opção</option>
            {difficultyOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.mainDifficulty && <span className="field-error">{errors.mainDifficulty}</span>}
        </div>
      </div>

      <fieldset className="field-block option-field">
        <legend>O escritório possui site atualmente?</legend>
        <div className="segmented-options">
          {websiteOptions.map((option) => (
            <label key={option} className={form.hasWebsite === option ? "is-selected" : ""}>
              <input
                type="radio"
                name="hasWebsite"
                value={option}
                checked={form.hasWebsite === option}
                onChange={updateField}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.hasWebsite && <span className="field-error">{errors.hasWebsite}</span>}
      </fieldset>

      <div className="field-block">
        <label htmlFor="message">Mensagem</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={updateField}
          rows="5"
          aria-invalid={Boolean(errors.message)}
          placeholder="Conte brevemente como seu escritório organiza clientes, atendimento e acompanhamento de casos hoje."
        />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      {feedback && (
        <div className={`form-feedback ${status === "success" ? "success" : "error"}`} role="status">
          {feedback}
        </div>
      )}

      <button className="btn btn-primary form-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Enviando contato..." : "Solicitar demonstração"}
        <span className="arrow" aria-hidden="true">→</span>
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", value, onChange, error, ...props }) {
  return (
    <div className="field-block">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
