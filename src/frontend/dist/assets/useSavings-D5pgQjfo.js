import { a as createLucideIcon, i as useQuery, j as useMutation } from "./Layout-PSp7ewt2.js";
import { u as useQueryClient } from "./index-OsijBxcq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const INCOME_KEY = "budget_income";
const BALANCE_KEY = "budget_balance";
function loadIncome() {
  const val = localStorage.getItem(INCOME_KEY);
  return val ? Number.parseFloat(val) : 1200;
}
function loadBalance() {
  const val = localStorage.getItem(BALANCE_KEY);
  return val ? Number.parseFloat(val) : 1250;
}
function useSavingsProfile() {
  return useQuery({
    queryKey: ["savings"],
    queryFn: () => ({
      income: loadIncome(),
      currentBalance: loadBalance()
    })
  });
}
function useUpdateIncome() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (income) => {
      localStorage.setItem(INCOME_KEY, String(income));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["savings"] });
      qc.invalidateQueries({ queryKey: ["income"] });
      qc.invalidateQueries({ queryKey: ["summary"] });
    }
  });
}
export {
  Check as C,
  Pencil as P,
  X,
  useUpdateIncome as a,
  useSavingsProfile as u
};
