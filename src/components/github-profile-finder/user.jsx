export default function User({user}) {
    const {avatar_url, followers, following, name, login, public_repos, created_at} = user

    const createDate = new Date(created_at)

    return(
        <div className="user">
            <div>
                <img src={avatar_url} alt="User" className="avatar" />
            </div>
            <div>
                <a href={`https://github.com/${login}`}>{name || login}</a>
                <p>User joined on 
                    {` ${createDate.getDate()} ${createDate.toLocaleDateString("en-us", {month: "short"})} ${createDate.getFullYear()}`}
                </p>
            </div>
            <div>
                <div>
                    <p>Public Repos</p>
                    <p>{public_repos}</p>
                </div>
                <div>
                    <p>Followers</p>
                    <p>{followers}</p>
                </div>
                <div>
                    <p>Followings</p>
                    <p>{following}</p>
                </div>
            </div>
        </div>
    )
}