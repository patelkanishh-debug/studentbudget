import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Common "../types/common";
import TxTypes "../types/transactions";
import SavTypes "../types/savings";

module {
  public func getOrCreateProfile(
    profiles : Map.Map<Common.UserId, SavTypes.SavingsProfile>,
    userId : Common.UserId,
  ) : SavTypes.SavingsProfile {
    switch (profiles.get(userId)) {
      case (?p) p;
      case null {
        let profile : SavTypes.SavingsProfile = { userId; income = 0.0 };
        profiles.add(userId, profile);
        profile;
      };
    };
  };

  public func updateIncome(
    profiles : Map.Map<Common.UserId, SavTypes.SavingsProfile>,
    userId : Common.UserId,
    income : Float,
  ) : () {
    profiles.add(userId, { userId; income });
  };

  public func getCurrentBalance(
    profiles : Map.Map<Common.UserId, SavTypes.SavingsProfile>,
    transactions : List.List<TxTypes.Transaction>,
    userId : Common.UserId,
  ) : Float {
    let income = switch (profiles.get(userId)) {
      case (?p) p.income;
      case null 0.0;
    };
    let totalSpent = transactions.foldLeft(
      0.0,
      func(acc, tx) {
        if (Principal.equal(tx.userId, userId)) acc + tx.amount else acc;
      },
    );
    income - totalSpent;
  };
};
