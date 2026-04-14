import List "mo:core/List";
import Map "mo:core/Map";
import Common "types/common";
import TxTypes "types/transactions";
import SavTypes "types/savings";
import TransactionsApi "mixins/transactions-api";
import SavingsApi "mixins/savings-api";

actor {
  let transactions = List.empty<TxTypes.Transaction>();
  let nextIdBox = List.fromArray<Nat>([0]);
  let savingsProfiles = Map.empty<Common.UserId, SavTypes.SavingsProfile>();

  include TransactionsApi(transactions, nextIdBox);
  include SavingsApi(savingsProfiles, transactions);
};
