import React, { useState, useRef, useEffect } from "react";
import EmojiPicker from "emoji-picker-react";
import "./css/Main.css"; // Adjust path if needed
import { MdChatBubbleOutline } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import { BsThreeDotsVertical } from "react-icons/bs";
import { BsChatDots, BsCircle } from "react-icons/bs";
import { MdOutlineCampaign } from "react-icons/md";
import { IoMdSettings } from "react-icons/io";
import { IoRadioButtonOnOutline } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa"; // Profile avatar
import { BsEmojiSmile } from "react-icons/bs";
import { AiOutlinePaperClip } from "react-icons/ai";
import { MdBusinessCenter } from "react-icons/md";
import {
  FaImage,
  FaCamera,
  FaFile,
  FaMapMarkerAlt,
  FaHeadphones,
  FaSearch,
  FaPoll,
  FaSignOutAlt,
  FaStar,
  FaTag,
  FaShoppingCart,
  FaInfoCircle,
  FaFacebook,
  FaReply,
  FaUsers,
  FaCheckSquare,
  FaBellSlash,
  FaTimes,
  FaTrashAlt,
} from "react-icons/fa";
const WhatsAppClone = () => {
  const [inputValue, setInputValue] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showHeaderMenu, setShowHeaderMenu] = useState(false);
  const [showMainHeaderMenu, setShowMainHeaderMenu] = useState(false);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const emojiWrapperRef = useRef(null);
  const attachMenuRef = useRef(null);
  const headerMenuRef = useRef(null);
  const mainHeaderMenuRef = useRef(null);

  const handleEmojiClick = (emojiData) => {
    setInputValue((prev) => prev + emojiData.emoji);
  };

  // Close emoji picker when clicking outside
  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close emoji picker
      if (
        emojiWrapperRef.current &&
        !emojiWrapperRef.current.contains(event.target) &&
        !event.target.closest('.chat-icon[title="Emoji"]')
      ) {
        setShowEmojiPicker(false);
      }

      // Close attach menu
      if (
        attachMenuRef.current &&
        !attachMenuRef.current.contains(event.target) &&
        !event.target.closest('.chat-icon[title="Attach"]')
      ) {
        setShowAttachMenu(false);
      }

      // Close header menu - Add this section
      if (
        headerMenuRef.current &&
        !headerMenuRef.current.contains(event.target) &&
        !event.target.closest('.icon[title="Menu"]')
      ) {
        setShowHeaderMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleSend = () => {
    if (inputValue.trim()) {
      console.log("Sending message:", inputValue);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };
  const handleAttachClick = (type) => {
    console.log("Selected attachment type:", type);
    setShowAttachMenu(false);
    // Here you can add logic for each attachment type
    // For example, open file picker, camera, etc.
  };
  // Close emoji picker when clicking outside
  // Close all menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close emoji picker
      if (
        emojiWrapperRef.current &&
        !emojiWrapperRef.current.contains(event.target) &&
        !event.target.closest('.chat-icon[title="Emoji"]')
      ) {
        setShowEmojiPicker(false);
      }

      // Close attach menu
      if (
        attachMenuRef.current &&
        !attachMenuRef.current.contains(event.target) &&
        !event.target.closest('.chat-icon[title="Attach"]')
      ) {
        setShowAttachMenu(false);
      }

      // Close sidebar header menu
      if (
        headerMenuRef.current &&
        !headerMenuRef.current.contains(event.target) &&
        !event.target.closest('.icon[title="Menu"]')
      ) {
        setShowHeaderMenu(false);
      }

      // Close main header menu - Add this
      if (
        mainHeaderMenuRef.current &&
        !mainHeaderMenuRef.current.contains(event.target) &&
        !event.target.closest('.header-icon[title="More options"]')
      ) {
        setShowMainHeaderMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleHeaderMenuClick = (action) => {
    console.log("Menu action:", action);
    setShowHeaderMenu(false);

    // Add logic for each action
    switch (action) {
      case "businessTools":
        console.log("Opening business tools...");
        break;
      case "newGroup":
        console.log("Creating new group...");
        break;
      case "advertise":
        console.log("Opening Facebook ads...");
        break;
      case "catalog":
        console.log("Opening catalog...");
        break;
      case "quickReplies":
        console.log("Opening quick replies...");
        break;
      case "starred":
        console.log("Opening starred messages...");
        break;
      case "labels":
        console.log("Opening labels...");
        break;
      case "logout":
        console.log("Logging out...");
        break;
      default:
        break;
    }
  };
  const handleMainHeaderMenuClick = (action) => {
    console.log("Main header menu action:", action);
    setShowMainHeaderMenu(false);

    switch (action) {
      case "groupInfo":
        console.log("Opening group info...");
        break;
      case "selectMessages":
        console.log("Selecting messages...");
        break;
      case "muteNotifications":
        console.log("Muting notifications...");
        break;
      case "addToFavorite":
        console.log("Adding to favorites...");
        break;
      case "closeChat":
        console.log("Closing chat...");
        break;
      case "clearChat":
        console.log("Clearing chat...");
        break;
      case "exitGroup":
        console.log("Exiting group...");
        break;
      default:
        break;
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Sidebar */}
      <div className="nav-sidebar">
        <BsChatDots className="nav-icon" title="Chats" />
        <IoRadioButtonOnOutline className="nav-icon" title="Status" />
        <FaUsers className="nav-icon" title="Communities" />
        <MdOutlineCampaign className="nav-icon" title="Channels" />
        <IoMdSettings className="nav-icon settings" title="Settings" />
        <FaUserCircle className="nav-avatar" title="Profile" />
      </div>
      {/* Sidebar */}
      <aside className="sidebar">
        <header className="sidebar-header">
          <h2>WhatsApp</h2>
          <div className="header-actions">
            <div className="new-chat-icon">
              <MdChatBubbleOutline className="chat-bubble" />
              <AiOutlinePlus className="plus" />
            </div>
            {/* Update this three-dot icon */}
            <div className="header-menu-wrapper" ref={headerMenuRef}>
              <BsThreeDotsVertical
                className="icon"
                title="Menu"
                onClick={() => setShowHeaderMenu((prev) => !prev)}
              />
              {showHeaderMenu && (
                <div className="header-menu">
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("businessTools")}
                  >
                    <MdBusinessCenter className="menu-icon" />
                    <span>Business tools</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("newGroup")}
                  >
                    <FaUsers className="menu-icon" />
                    <span>New group</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("advertise")}
                  >
                    <FaFacebook className="menu-icon" />
                    <span>Advertise on Facebook</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("catalog")}
                  >
                    <FaShoppingCart className="menu-icon" />
                    <span>Catalog</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("quickReplies")}
                  >
                    <FaReply className="menu-icon" />
                    <span>Quick replies</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("starred")}
                  >
                    <FaStar className="menu-icon" />
                    <span>Starred messages</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleHeaderMenuClick("labels")}
                  >
                    <FaTag className="menu-icon" />
                    <span>Labels</span>
                  </div>
                  <div className="header-menu-divider"></div>
                  <div
                    className="header-menu-item logout"
                    onClick={() => handleHeaderMenuClick("logout")}
                  >
                    <FaSignOutAlt className="menu-icon" />
                    <span>Log out</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="sidebar-search">
          <FaSearch
            className="search-icon"
            title="Search messages"
            onClick={() => console.log("Search messages clicked")}
          />
          <input type="text" placeholder="Search or start new chat" />
        </div>

        <div className="chat-list">
          <div className="chat-item active">
            <div className="chat-name">John Doe</div>
            <div className="chat-preview">Hey, are you available?</div>
          </div>
          <div className="chat-item">
            <div className="chat-name">Sarah Smith</div>
            <div className="chat-preview">Thanks for your help!</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Header */}
        <header className="main-header">
          <div className="chat-info">
            <h3>John Doe</h3>
            <p>online</p>
          </div>
          <div className="main-header-actions">
            <FaSearch
              className="header-icon"
              title="Search messages"
              onClick={() => setShowSearchPanel((prev) => !prev)}
            />
            <div className="main-header-menu-wrapper" ref={mainHeaderMenuRef}>
              <BsThreeDotsVertical
                className="header-icon"
                title="More options"
                onClick={() => setShowMainHeaderMenu((prev) => !prev)}
              />
              {showMainHeaderMenu && (
                <div className="main-header-menu">
                  <div
                    className="header-menu-item"
                    onClick={() => handleMainHeaderMenuClick("groupInfo")}
                  >
                    <FaInfoCircle className="menu-icon" />
                    <span>Group info</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleMainHeaderMenuClick("selectMessages")}
                  >
                    <FaCheckSquare className="menu-icon" />
                    <span>Select messages</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() =>
                      handleMainHeaderMenuClick("muteNotifications")
                    }
                  >
                    <FaBellSlash className="menu-icon" />
                    <span>Mute notifications</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleMainHeaderMenuClick("addToFavorite")}
                  >
                    <FaStar className="menu-icon" />
                    <span>Add to favorite</span>
                  </div>
                  <div className="header-menu-divider"></div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleMainHeaderMenuClick("closeChat")}
                  >
                    <FaTimes className="menu-icon" />
                    <span>Close chat</span>
                  </div>
                  <div
                    className="header-menu-item"
                    onClick={() => handleMainHeaderMenuClick("clearChat")}
                  >
                    <FaTrashAlt className="menu-icon" />
                    <span>Clear chat</span>
                  </div>
                  <div
                    className="header-menu-item logout"
                    onClick={() => handleMainHeaderMenuClick("exitGroup")}
                  >
                    <FaSignOutAlt className="menu-icon" />
                    <span>Exit group</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
        {showSearchPanel && (
          <div className="search-panel">
            <header className="search-header">
              <FaTimes
                className="close-icon"
                onClick={() => setShowSearchPanel(false)}
              />
              <h4>Search messages</h4>
            </header>

            <div className="search-box">
              <FaSearch className="search-input-icon" />
              <input
                type="text"
                placeholder="Search for messages within John Doe"
                className="search-input"
              />
            </div>

            <div className="search-hint">
              Search for messages within this chat.
            </div>
          </div>
        )}

        {/* Chat Window */}
        <div className="chat-window">
          <div className="message received">Hi, how are you?</div>
          <div className="message sent">I’m good, thanks! How about you?</div>
          <div className="message received">
            Doing well, thanks for asking 😊
          </div>
        </div>

        {/* Input Box */}
        <footer className="chat-input">
          <div className="chat-input-inner">
            {/* Emoji Button */}
            <div className="emoji-wrapper" ref={emojiWrapperRef}>
              <BsEmojiSmile
                className="chat-icon"
                title="Emoji"
                onClick={() => setShowEmojiPicker((prev) => !prev)}
              />
              {showEmojiPicker && (
                <div className="emoji-picker">
                  <EmojiPicker
                    onEmojiClick={handleEmojiClick}
                    theme="light" // Force light theme
                    skinTonesDisabled // Disable skin tone picker if causing issues
                  />
                </div>
              )}
            </div>

            {/* Attach Icon with Menu */}
            <div className="attach-wrapper" ref={attachMenuRef}>
              <AiOutlinePaperClip
                className="chat-icon"
                title="Attach"
                onClick={() => setShowAttachMenu((prev) => !prev)}
              />
              {showAttachMenu && (
                <div className="attach-menu">
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("photos")}
                  >
                    <FaImage className="attach-icon photos-icon" />
                    <span>Photos & Videos</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("camera")}
                  >
                    <FaCamera className="attach-icon camera-icon" />
                    <span>Camera</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("document")}
                  >
                    <FaFile className="attach-icon document-icon" />
                    <span>Document</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("audio")}
                  >
                    <FaHeadphones className="attach-icon audio-icon" />
                    <span>Audio</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("location")}
                  >
                    <FaMapMarkerAlt className="attach-icon location-icon" />
                    <span>Location</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("contact")}
                  >
                    <MdContactPhone className="attach-icon contact-icon" />
                    <span>Contact</span>
                  </div>
                  <div
                    className="attach-menu-item"
                    onClick={() => handleAttachClick("poll")}
                  >
                    <FaPoll className="attach-icon poll-icon" />
                    <span>Poll</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <input
              type="text"
              placeholder="Type a message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="message-input" // Add this class
            />

            {/* Send */}
            <button onClick={handleSend}>Send</button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default WhatsAppClone;
