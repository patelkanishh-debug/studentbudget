import List "mo:core/List";
import Common "../types/common";
import Types "../types/transactions";
import TransactionsLib "../lib/transactions";

mixin (
  transactions : List.List<Types.Transaction>,
  nextIdBox : List.List<Nat>,
) {
  public shared ({ caller }) func addTransaction(input : Types.TransactionInput) : async Types.Transaction {
    TransactionsLib.addTransaction(transactions, nextIdBox, caller, input);
  };

  public shared query ({ caller }) func getTransactionsByMonth(month : Nat, year : Nat) : async [Types.Transaction] {
    TransactionsLib.getTransactionsByMonth(transactions, caller, month, year);
  };

  public shared ({ caller }) func deleteTransaction(id : Common.TransactionId) : async Bool {
    TransactionsLib.deleteTransaction(transactions, caller, id);
  };

  public shared query ({ caller }) func getMonthlySummary(month : Nat, year : Nat) : async Types.MonthlySummary {
    TransactionsLib.getMonthlySummary(transactions, caller, month, year);
  };
};
