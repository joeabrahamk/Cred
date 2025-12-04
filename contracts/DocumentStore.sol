// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DocumentStore {
    struct Document {
        string title;
        string cid;
        uint256 score;
        string url;
        uint256 timestamp;
    }

    mapping(address => Document[]) private _documentsByUser;

    event DocumentStored(
        address indexed user,
        string title,
        string cid,
        uint256 score,
        string url,
        uint256 timestamp
    );

    function storeDocument(
        string calldata title,
        string calldata cid,
        uint256 score,
        string calldata url
    ) external {
        Document memory doc = Document({
            title: title,
            cid: cid,
            score: score,
            url: url,
            timestamp: block.timestamp
        });
        _documentsByUser[msg.sender].push(doc);
        emit DocumentStored(
            msg.sender,
            title,
            cid,
            score,
            url,
            block.timestamp
        );
    }

    function getUserDocuments(
        address user
    ) external view returns (Document[] memory) {
        return _documentsByUser[user];
    }
}
