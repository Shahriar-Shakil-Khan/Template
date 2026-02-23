import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import biscLogo from "../../assets/human.png";

const safeParse = (v) => {
  try {
    return typeof v === "string" ? JSON.parse(v) : v;
  } catch {
    return v;
  }
};

const Account_Number = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const search = new URLSearchParams(location.search);
  const parameterFromUrl = search.get("parameter"); // may be null
  const rawUrlFromUrl = search.get("rawUrl") || "N8N";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiResult, setApiResult] = useState(null);
  const [error, setError] = useState("");

  const [serviceTitle, setServiceTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [confMsg, setConfMsg] = useState("");

  const API_URL = "/api/ussd/process";
  const DEFAULT_PARAMETER = "INS;F4;"+parameterFromUrl+";1";
  

  const handleOtpSubmit = async (e) => {
    const parameterToUse =  DEFAULT_PARAMETER;
    const followPayload = {
        parameter:"INS;F2;"+parameterFromUrl+";"+otp,
        rawUrl: rawUrlFromUrl,
      };
      console.log(followPayload)
    try {
           const res = await fetch(API_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(followPayload),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if(data.text === "I"){
              console.log("Invalid OTP");
            }
            else if(data.text === "A"){
              navigate("/pin");
            }
            else{
              console.log("Unknown response:", data);
            }
      } catch (err) {
        setError(err.message || "Network error");
      } finally {
        setLoading(false);
      }


  }


  useEffect(() => {

    const sendRequest = async () => {
      const parameterToUse =  DEFAULT_PARAMETER;
      console.log(parameterToUse)
      setLoading(true);
      setError("");
      setApiResult(null);

      const payload = { parameter: parameterToUse, rawUrl: rawUrlFromUrl };
      
      const followPayload = {
        parameter:
          typeof parameterToUse === "string" ? parameterToUse.replace(/F4/g, "F5") : parameterToUse,
        rawUrl: rawUrlFromUrl,
      };

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setApiResult(data);

        const parsed = data && data.text ? safeParse(data.text) : null;
        if (Array.isArray(parsed) && parsed[0]) {
          const info = parsed[0];
          console.log(info.CONF_MSG);
          setServiceTitle(info.SERVICE_TITLE || "");
          setClientName(info.CLINT_NAME || "");
          setSessionId(info.SESSION_ID || info.WALLET_ID || "");
          setConfMsg(info.CONF_MSG.replace(/["*]/g, m => (m === '*' ? '  ' : '')) || "");


        }

        if (Array.isArray(parsed) && parsed[0]?.SERVICE_OTP === "Y") {
          try {
            const res1 = await fetch(API_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(followPayload),
            });
            if (!res1.ok) throw new Error(`HTTP ${res1.status}`);
            const data1 = await res1.json();

            if (String(data1.text) === "Success") {
              setApiResult(data1);
            } else {
              setError(data1?.message || data1?.text || "Follow-up failed");
            }
          } catch (followErr) {
            setError(followErr.message || "Network error on follow-up");
          }
        }
      } catch (err) {
        setError(err.message || "Network error");
      } finally {
        setLoading(false);
      }
    };

    sendRequest();
    // run only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="flex items-start gap-3 p-2">
        <img src={biscLogo} alt="logo" className="w-12 h-12 object-contain" />

        <div className="flex-1 flex justify-between items-start">
          {/* left column: CLINT_NAME (top) then SESSION_ID (below) */}
          <div>
            {clientName ? (
              <div className="text-left">
                <h2 className="text-gray-600  text-xs">Name: {clientName}</h2>
                {sessionId && <p className="text-gray-600 text-xs mt-1 ">Session: {sessionId}</p>}
              </div>
            ) : (
              <div className="text-left">
                <h2 className="text-gray-800 font-semibold text-sm invisible">placeholder</h2>
                <p className="text-gray-500 text-xs mt-1 invisible">placeholder</p>
              </div>
            )}
          </div>

          <div className="max-w-[65%]">
            <div className="flex gap-2">
              <div >
                <h2 className="text-gray-600 text-xs truncate">{serviceTitle} :</h2>
              </div>
              <div>
                <p className="text-gray-500 text-xs break-words truncate">{confMsg}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-[40vh] bg-[#101330] text-white py-8">
        <h1 className="text-lg font-medium mb-4">Enter OTP</h1>

        <input
          type="text"
          placeholder="Enter your OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-80 text-center text-gray-800 text-lg py-2 px-3 rounded-md outline-none border border-gray-200 shadow-sm focus:ring-2 focus:ring-pink-300 focus:border-pink-400 mb-4 bg-white"
        />

        <p className="text-sm">
          Confirm and proceed,&nbsp;
          <a href="#" className="underline font-medium text-white hover:text-gray-200">
            terms &amp; conditions
          </a>
        </p>
      </div>

      

      <div className="flex border-t border-gray-200 mt-2 gap-2">
        <button
          className="flex-1 py-3 border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50"
          onClick={() => navigate(-1)}
          disabled={loading}
        >
          Cancel
        </button>
        <button
          className="flex-1 py-3 text-white font-medium bg-[#101330] cursor-pointer hover:bg-[#1a1a4d]"
          onClick={handleOtpSubmit}
          disabled={loading}
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default Account_Number;



