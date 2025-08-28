
import React from "react";
import { Field, useFormikContext } from "formik";
import InputBox from "../../Widgets/Inputbox/Input_box";
import Dropdown from "../../Widgets/Dropdown/Dropdown";
import { Button } from "@mui/material";
import styles from "../Concession/ConcessionInfoSection.module.css";

const ConcessionInfoSection = ({ handleNext, setCouponDetails, onCouponSubmit }) => {
  const fields = [
    { label: "1st Year Concession", name: "yearConcession1st" },
    { label: "2nd Year Concession", name: "yearConcession2nd" },
    { label: "3rd Year Concession", name: "yearConcession3rd" },
    { label: "Given By", name: "givenBy" },
    { label: "Description", name: "description" },
    { label: "Authorized By", name: "authorizedBy" },
  ];

  const reasonOptions = [
    { value: "", label: "Select Reason" },
    { value: "MLA", label: "MLA" },
    { value: "Merit", label: "Merit" },
    { value: "Employee", label: "Employee" },
    { value: "Other", label: "Other" },
  ];

  const { setFieldValue, values, errors, touched, handleSubmit } = useFormikContext();

  const handleApplyCoupon = () => {
    setCouponDetails((prev) => ({ ...prev, code: values.coupon }));
    onCouponSubmit();
  };

  return (
    <div className={styles.concessionsContainer}>
      {/* Coupon Section */}
      <div className={styles.applyCouponLabel}>
        <label>
          Apply Coupon
          <div className={styles.line}></div>
        </label>
      </div>

      <div className={styles.couponSection}>
        <InputBox
          name="coupon"
          placeholder="Enter Coupon"
          className={styles.couponInput}
        />
        <Button
          variant="contained"
          className={styles.applyBtn}
          onClick={handleApplyCoupon}
        >
          Apply Coupon
        </Button>
      </div>

      {/* Input Fields */}
      <div className={styles.concessionsFields}>
        {fields.map((field, index) => (
          <div className={styles.concessionInput} key={index}>
            <Field name={field.name} as={InputBox} label={field.label} />
            {touched[field.name] && errors[field.name] && (
              <div className={styles.error}>{errors[field.name]}</div>
            )}
          </div>
        ))}

        {/* Yes/No Buttons */}
        <div className={styles.yesnoSection}>
          <label>Concession Written on Application</label>
          <div className={styles.yesnoButtons}>
            <Button
              variant={
                values.concessionWritten === "yes" ? "contained" : "outlined"
              }
              className={styles.yes}
              onClick={() => setFieldValue("concessionWritten", "yes")}
            >
              Yes
            </Button>
            <Button
              variant={
                values.concessionWritten === "no" ? "contained" : "outlined"
              }
              className={styles.no}
              onClick={() => setFieldValue("concessionWritten", "no")}
            >
              No
            </Button>
          </div>
          {touched.concessionWritten && errors.concessionWritten && (
            <div className={styles.error}>{errors.concessionWritten}</div>
          )}
        </div>

        {/* Dropdown */}
        <div className={styles.dropdownSection}>
          <Field
            name="reason"
            as={Dropdown}
            dropdownname="Reason"
            label="Reason"
            options={reasonOptions}
          />
          {touched.reason && errors.reason && (
            <div className={styles.error}>{errors.reason}</div>
          )}
        </div>
      </div>

      {/* Proceed Button */}
      <div className={styles.proceedBtn}>
        <button
          type="button"
          className={styles.nextBtn}
          onClick={() => handleNext()}
        >
          Proceed to Add Address
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
          >
            <path
              d="M5.5 11C4.94772 11 4.5 11.4477 4.5 12C4.5 12.5523 4.94772 13 5.5 13V11ZM21.2071 12.7071C21.5976 12.3166 21.5976 11.6834 21.2071 11.2929L14.8431 4.92893C14.4526 4.53841 13.8195 4.53841 13.4289 4.92893C13.0384 5.31946 13.0384 5.95262 13.4289 6.34315L19.0858 12L13.4289 17.6569C13.0384 18.0474 13.0384 18.6805 13.4289 19.0711C13.8195 19.4616 14.4526 19.4616 14.8431 19.0711L21.2071 12.7071ZM5.5 12V13H20.5V12V11H5.5V12Z"
              fill="white"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ConcessionInfoSection;
