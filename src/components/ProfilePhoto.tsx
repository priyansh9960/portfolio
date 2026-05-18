import React, { useState } from 'react';
import profilePhoto from '../assets/profile-photo.jpeg';

interface ProfilePhotoProps {
    variant?: 'desktop' | 'mobile';
}

const ProfilePhoto: React.FC<ProfilePhotoProps> = ({ variant = 'desktop' }) => {
    const [hasError, setHasError] = useState(false);

    return (
        <div className={`profile-photo profile-photo-${variant} ${hasError ? 'is-missing' : ''}`}>
            {!hasError && (
                <img
                    src={profilePhoto}
                    alt="Priyanshu Singh portrait"
                    onError={() => setHasError(true)}
                />
            )}
            <span>PS</span>
        </div>
    );
};

export default ProfilePhoto;
