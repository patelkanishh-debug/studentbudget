import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import TxTypes "../types/transactions";
import SavTypes "../types/savings";
import SavingsLib "../lib/savings";

mixin (
  savingsProfiles : Map.Map<Common.UserId, SavTypes.SavingsProfile>,
  transactions : List.List<TxTypes.Transaction>,
) {
  public shared ({ caller }) func updateIncome(income : Float) : async () {
    SavingsLib.updateIncome(savingsProfiles, caller, income);
  };

  public shared query ({ caller }) func getCurrentBalance() : async Float {
    SavingsLib.getCurrentBalance(savingsProfiles, transactions, caller);
  };

  public shared query ({ caller }) func getIncome() : async Float {
    switch (savingsProfiles.get(caller)) {
      case (?p) p.income;
      case null 0.0;
    };
  };
};
