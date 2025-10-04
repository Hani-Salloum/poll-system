"use client";

import { useState } from "react";
import { prepareResetPassword, resetPassword } from "@/requests/auth";
import { Input } from "@/components/reusable/input";
import Button from "@/components/reusable/btn";

export default function ResetPasswordForm() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendCode = async () => {
    setLoading(true);
    setError("");
    try {
      await prepareResetPassword({ email });
      setStep(2);
    } catch (err) {
      setError("فشل إرسال الرمز. تحقق من البريد الإلكتروني.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setLoading(true);
    setError("");
    try {
      await resetPassword({ email, reset_password_code: code, password });
      window.location.href = "/login";
    } catch (err) {
      setError("فشل إعادة تعيين كلمة المرور. تحقق من الرمز.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[82vh] bg-white flex items-center justify-center p-4">
      <div className=" rounded-2xl p-8 w-full max-w-6xl">
        <h1 className="text-2xl font-bold text-right mb-6">
          إعادة تعيين كلمة المرور
        </h1>

        {step === 1 ? (
          <div className="space-y-4">
            <Input
              label="البريد الإلكتروني"
              labelPosition="right"
              rtl
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && (
              <p className="text-red-500 text-sm text-right">{error}</p>
            )}
            <Button
              variant="main"
              onClick={handleSendCode}
              title={loading ? "جاري الإرسال..." : "إرسال رمز التحقق"}
              disabled={loading || !email}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-600 text-right text-sm mb-4">
              {email} تم إرسال رمز التحقق إلى 
            </p>
            <Input
              label="رمز التحقق"
              labelPosition="right"
              rtl
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <Input
              label="كلمة المرور الجديدة"
              labelPosition="right"
              rtl
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && (
              <p className="text-red-500 text-sm text-right">{error}</p>
            )}
            <Button
              variant="main"
              onClick={handleResetPassword}
              title={loading ? "جاري التحديث..." : "تحديث كلمة المرور"}
              disabled={loading || !code || !password}
            />
            <button
              onClick={() => setStep(1)}
              className="text-primary cursor-pointer text-sm w-full text-right"
            >
              إعادة إرسال الرمز
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
