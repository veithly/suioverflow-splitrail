module splitrail_core::rail {
    use std::string::{Self, String};
    use sui::event;

    public struct RailReceipt has key, store {
        id: UID,
        owner: address,
        label: String,
        recipients: u64,
        total_sui_mist: u64,
        settled_at_ms: u64,
    }

    public struct SplitSettled has copy, drop {
        receipt_id: ID,
        owner: address,
        recipients: u64,
        total_sui_mist: u64,
    }

    public entry fun settle(
        label: vector<u8>,
        recipients: u64,
        total_sui_mist: u64,
        clock: &sui::clock::Clock,
        ctx: &mut TxContext,
    ) {
        let owner = tx_context::sender(ctx);
        let receipt = RailReceipt {
            id: object::new(ctx),
            owner,
            label: string::utf8(label),
            recipients,
            total_sui_mist,
            settled_at_ms: sui::clock::timestamp_ms(clock),
        };
        let receipt_id = object::id(&receipt);
        event::emit(SplitSettled { receipt_id, owner, recipients, total_sui_mist });
        transfer::public_transfer(receipt, owner);
    }
}
