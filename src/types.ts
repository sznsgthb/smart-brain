// FUNCTION TYPES


// PROPS TYPES

export type DashboardProps = {
    input: string
    setInput: React.Dispatch<React.SetStateAction<string>>;
    imageUrl: string;
    setImageUrl: React.Dispatch<React.SetStateAction<string>>;
    faces: any;
    setFaces: React.Dispatch<React.SetStateAction<any>>;
    user: any;
    setUser: React.Dispatch<React.SetStateAction<any>>;
}

export type FaceRecognitionProps = {
    imageUrl: any;
    faces: any;
}

export type ImageLinkFormProps = {
    onInputChange: any;
    onPictureSubmit: any;
}

export type LogoProps = {
    
}

export type NavigationProps = {
    onRouteChange: (route: string) => void;
    isSignedIn: boolean;
}

export type RankProps = {
    name: string;
    entries: number;
};

export type RegisterProps = {
    loadUser: any;
    onRouteChange: any;
}

export type SentimentProps = {
    sentiments: [];
}

export type SignInProps = {
    loadUser: any;
    onRouteChange: any;
}
