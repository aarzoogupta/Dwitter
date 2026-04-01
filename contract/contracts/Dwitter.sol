pragma solidity ^0.8.4;
import "hardhat/console.sol";

contract Dwitter {
    struct User {
        address wallet;
        string name;
        string username;
        string bio;
        string avatar;
    }
    uint256 nextTweetId = 1;

    struct Tweet {
        uint256 id;
        address author;
        string content;
        uint256 timestamp;
    }
    mapping(address => string) public usernames;
    mapping(string => User) public users;
    mapping(uint256 => Tweet) public tweets;
    mapping(address => uint256[]) public userTweets;

    function signup (string memory _username, string memory _name, string memory _bio, string memory _avatar) public {
        require(bytes(usernames[msg.sender]).length == 0, "User already exists!");
        require(users[_username].wallet == address(0), "User with same username already exists!");

        users[_username] = User(
            {
                wallet: msg.sender,
                name: _name,
                username: _username,
                bio: _bio,
                avatar: _avatar
            }
        );
        usernames[msg.sender] = _username;
    }

    function getUser(address _wallet) public view returns (User memory) {
        return users[usernames[_wallet]];
    }

    function postTweet(string memory _content) public returns (uint256) {
        tweets[nextTweetId] = Tweet({
            id: nextTweetId,
            author: msg.sender,
            content: _content,
            timestamp: block.timestamp
        });
        userTweets[msg.sender].push(nextTweetId);
        nextTweetId++;
        return (nextTweetId-1);
    }
}