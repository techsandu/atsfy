import React, { useState } from 'react';

export const SalesReport: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="flex flex-col gap-[31px] w-[356px] bg-white pt-6 pb-7 px-4 rounded-lg max-md:w-full">
      <div className="flex items-center justify-between">
        <h3 className="text-[#0E1216] text-[22px] font-bold leading-[26.4px]">
          Sales Report
        </h3>
        <button 
          onClick={() => setIsVisible(false)}
          className="hover:bg-gray-100 p-1 rounded"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.375 14.375L5.625 5.625M14.375 5.625L5.625 14.375" stroke="#78828E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div className="flex h-[213px] items-start gap-2.5 relative max-sm:justify-center">
        <div
          dangerouslySetInnerHTML={{
            __html: `<svg width="287" height="213" viewBox="0 0 287 213" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M237.797 179.642C238.062 179.743 238.36 179.611 238.46 179.345C244.228 164.064 246.224 147.614 244.275 131.393C242.306 115.001 236.368 99.3368 226.976 85.7588C217.584 72.1808 205.021 61.0988 190.378 53.4737C175.734 45.8487 159.452 41.9108 142.942 42.0015C126.433 42.0923 110.194 46.2089 95.6357 53.9944C81.0769 61.7799 68.637 72.9993 59.3947 86.6797C50.1524 100.36 44.3868 116.089 42.5977 132.501C40.8272 148.743 43.004 165.17 48.9397 180.386C49.043 180.651 49.3421 180.781 49.6062 180.676C49.8704 180.571 49.9995 180.272 49.8963 180.008C44.0222 164.947 41.8681 148.688 43.6204 132.613C45.3913 116.366 51.0985 100.797 60.2471 87.2556C69.3958 73.7139 81.7096 62.6082 96.1208 54.9016C110.532 47.195 126.606 43.1201 142.948 43.0303C159.29 42.9405 175.408 46.8385 189.903 54.3862C204.398 61.934 216.833 72.9037 226.13 86.3441C235.427 99.7844 241.305 115.29 243.254 131.516C245.183 147.571 243.208 163.852 237.499 178.977C237.399 179.243 237.531 179.54 237.797 179.642Z" fill="#D9D9D9"/>
              <path d="M264.502 189.877C271.678 192.628 279.795 189.052 281.838 181.643C287.53 160.999 288.545 139.281 284.732 118.089C280.095 92.3184 268.496 68.3078 251.19 48.6577C233.884 29.0076 211.532 14.467 186.554 6.611C166.014 0.150679 144.342 -1.58678 123.143 1.45116C115.536 2.54131 110.963 10.1414 112.785 17.6071C114.606 25.0728 122.136 29.5591 129.766 28.6467C145.997 26.7059 162.511 28.2215 178.205 33.1575C198.339 39.4901 216.356 51.2108 230.306 67.0502C244.256 82.8896 253.606 102.244 257.343 123.017C260.257 139.209 259.673 155.781 255.697 171.637C253.828 179.091 257.327 187.127 264.502 189.877Z" fill="#A650FF"/>
              <path d="M101.426 20.9347C98.9313 13.6663 90.9801 9.73539 83.9875 12.9224C70.6727 18.9908 58.3389 27.0717 47.429 36.9044C33.0667 49.8487 21.4683 65.5619 13.3303 83.1006C5.19225 100.639 0.68244 119.642 0.0716262 138.967C-0.392359 153.646 1.40072 168.282 5.36399 182.368C7.44541 189.765 15.581 193.298 22.7422 190.511C29.9033 187.723 33.3601 179.668 31.4518 172.224C28.7477 161.676 27.5408 150.776 27.8863 139.846C28.3787 124.268 32.0139 108.951 38.5737 94.8137C45.1336 80.6763 54.4827 68.0103 66.0598 57.5762C74.1831 50.255 83.2858 44.1385 93.0865 39.3926C100.003 36.0433 103.921 28.203 101.426 20.9347Z" fill="url(#paint0_linear_chart)"/>
              <defs>
                <linearGradient id="paint0_linear_chart" x1="143.5" y1="0" x2="143.5" y2="287" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
              </defs>
            </svg>`
          }}
        />
        
        <div className="absolute flex flex-col items-center gap-2 left-[103px] bottom-2">
          <div className="flex justify-center items-center bg-[#F9F9F9] p-[15px] rounded-[37px]">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 13.4375C19.7625 13.4375 19.525 13.35 19.3375 13.1625L15 8.82499L10.6625 13.1625C10.3 13.525 9.69999 13.525 9.33749 13.1625L6.83749 10.6625C6.47499 10.3 6.47499 9.69999 6.83749 9.33749L14.3375 1.83749C14.7 1.47499 15.3 1.47499 15.6625 1.83749L23.1625 9.33749C23.525 9.69999 23.525 10.3 23.1625 10.6625L20.6625 13.1625C20.475 13.35 20.2375 13.4375 20 13.4375ZM15 6.56249C15.2375 6.56249 15.475 6.64999 15.6625 6.83749L20 11.175L21.175 9.99999L15 3.82499L8.82498 9.99999L9.99999 11.175L14.3375 6.83749C14.525 6.64999 14.7625 6.56249 15 6.56249Z" fill="black"/>
              <path d="M15 28.4375C14.7625 28.4375 14.525 28.35 14.3375 28.1625L6.83749 20.6625C6.47499 20.3 6.47499 19.7 6.83749 19.3375L9.33749 16.8375C9.69999 16.475 10.3 16.475 10.6625 16.8375L15 21.175L19.3375 16.8375C19.7 16.475 20.3 16.475 20.6625 16.8375L23.1625 19.3375C23.525 19.7 23.525 20.3 23.1625 20.6625L15.6625 28.1625C15.475 28.35 15.2375 28.4375 15 28.4375ZM8.82498 20L15 26.175L21.175 20L20 18.825L15.6625 23.1625C15.3 23.525 14.7 23.525 14.3375 23.1625L9.99999 18.825L8.82498 20Z" fill="black"/>
              <path d="M24.6875 18.75C24.45 18.75 24.2125 18.6625 24.025 18.475L21.2125 15.6625C20.85 15.3 20.85 14.7 21.2125 14.3375L24.025 11.525C24.3875 11.1625 24.9875 11.1625 25.35 11.525L28.1625 14.3375C28.525 14.7 28.525 15.3 28.1625 15.6625L25.35 18.475C25.1625 18.6625 24.925 18.75 24.6875 18.75ZM23.2 15L24.6875 16.4875L26.175 15L24.6875 13.5125L23.2 15Z" fill="black"/>
              <path d="M5.31249 18.75C5.07499 18.75 4.83749 18.6625 4.64999 18.475L1.83749 15.6625C1.47499 15.3 1.47499 14.7 1.83749 14.3375L4.64999 11.525C5.01249 11.1625 5.61248 11.1625 5.97498 11.525L8.78749 14.3375C9.14998 14.7 9.14998 15.3 8.78749 15.6625L5.97498 18.475C5.78748 18.6625 5.54999 18.75 5.31249 18.75ZM3.82498 15L5.31249 16.4875L6.79999 15L5.31249 13.5125L3.82498 15Z" fill="black"/>
              <path d="M15 19.0375C14.7625 19.0375 14.525 18.95 14.3375 18.7625L11.2375 15.6625C10.875 15.3 10.875 14.7 11.2375 14.3375L14.3375 11.2375C14.7 10.875 15.3 10.875 15.6625 11.2375L18.7625 14.3375C19.125 14.7 19.125 15.3 18.7625 15.6625L15.6625 18.7625C15.475 18.9375 15.2375 19.0375 15 19.0375ZM13.225 15L15 16.775L16.775 15L15 13.225L13.225 15Z" fill="black"/>
            </svg>
          </div>
          <div className="text-[#0E1216] text-sm font-normal leading-[21px]">
            Summary
          </div>
          <div className="text-[#0E1216] text-[25px] font-semibold leading-[30px]">
            22,870
          </div>
        </div>
      </div>
      
      <div className="flex items-start gap-12 max-sm:flex-col max-sm:gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <div className="text-[#0E1216] text-sm font-normal leading-[21px]">
              Monthly
            </div>
            <div className="text-[#0E1216] text-[25px] font-semibold leading-[30px]">
              $8,097
            </div>
          </div>
          <div className="flex items-center gap-px">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5408 6.02003C10.43 6.02003 10.3192 5.97919 10.2317 5.89169L7.00001 2.66003L3.76834 5.89169C3.59917 6.06086 3.31917 6.06086 3.15001 5.89169C2.98084 5.72253 2.98084 5.44253 3.15001 5.27336L6.69084 1.73253C6.86001 1.56336 7.14001 1.56336 7.30917 1.73253L10.85 5.27336C11.0192 5.44253 11.0192 5.72253 10.85 5.89169C10.7683 5.97919 10.6517 6.02003 10.5408 6.02003Z" fill="url(#paint0_linear_arrow)"/>
              <path d="M7 12.3958C6.76083 12.3958 6.5625 12.1975 6.5625 11.9583V2.14081C6.5625 1.90164 6.76083 1.70331 7 1.70331C7.23917 1.70331 7.4375 1.90164 7.4375 2.14081V11.9583C7.4375 12.1975 7.23917 12.3958 7 12.3958Z" fill="url(#paint1_linear_arrow)"/>
              <defs>
                <linearGradient id="paint0_linear_arrow" x1="7.00001" y1="1.60565" x2="7.00001" y2="6.02003" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
                <linearGradient id="paint1_linear_arrow" x1="7" y1="1.70331" x2="7" y2="12.3958" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="text-sm font-normal leading-[21px]">
              <span className="font-semibold bg-gradient-to-b from-[#0184FF] to-[#0183FF] bg-clip-text text-transparent">19.6%</span>
              <span className="text-[#818181] ml-1">44.214 Usd</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <div className="text-[#0E1216] text-sm font-normal leading-[21px]">
              Yearly
            </div>
            <div className="text-[#0E1216] text-[25px] font-semibold leading-[30px]">
              $312,134
            </div>
          </div>
          <div className="flex items-center gap-px">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5408 6.02003C10.43 6.02003 10.3192 5.97919 10.2317 5.89169L7.00001 2.66003L3.76834 5.89169C3.59917 6.06086 3.31917 6.06086 3.15001 5.89169C2.98084 5.72253 2.98084 5.44253 3.15001 5.27336L6.69084 1.73253C6.86001 1.56336 7.14001 1.56336 7.30917 1.73253L10.85 5.27336C11.0192 5.44253 11.0192 5.72253 10.85 5.89169C10.7683 5.97919 10.6517 6.02003 10.5408 6.02003Z" fill="url(#paint0_linear_arrow2)"/>
              <path d="M7 12.3958C6.76083 12.3958 6.5625 12.1975 6.5625 11.9583V2.14081C6.5625 1.90164 6.76083 1.70331 7 1.70331C7.23917 1.70331 7.4375 1.90164 7.4375 2.14081V11.9583C7.4375 12.1975 7.23917 12.3958 7 12.3958Z" fill="url(#paint1_linear_arrow2)"/>
              <defs>
                <linearGradient id="paint0_linear_arrow2" x1="7.00001" y1="1.60565" x2="7.00001" y2="6.02003" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
                <linearGradient id="paint1_linear_arrow2" x1="7" y1="1.70331" x2="7" y2="12.3958" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0184FF"/>
                  <stop offset="1" stopColor="#0183FF"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="text-sm font-normal leading-[21px]">
              <span className="font-semibold bg-gradient-to-b from-[#0184FF] to-[#0183FF] bg-clip-text text-transparent">2.5%</span>
              <span className="text-[#818181] ml-1">301.002 Usd</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex h-[131px] flex-col justify-between">
        {[
          { city: 'Los Angeles', value: '201,192' },
          { city: 'New York', value: '192,054' },
          { city: 'Canada', value: '166,401' }
        ].map((item, index) => (
          <div key={index} className="flex items-start justify-between pb-4 border-b-[#F2F2F2] border-b border-solid">
            <div className="text-[#8B939C] text-sm font-normal leading-[21px]">
              {item.city}
            </div>
            <div className="text-[#0E1216] text-sm font-semibold leading-[21px]">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
