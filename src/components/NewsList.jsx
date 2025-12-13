import React from "react";
import styled from "styled-components";

const Container = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  font-family: sans-serif;
`;

const Card = styled.div`
  margin-bottom: 1rem;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  background: #fff;
  transition: transform 0.1s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Title = styled.a`
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  color: #333;

  &:hover {
    text-decoration: underline;
  }
`;

const Meta = styled.div`
  margin-top: 5px;
  font-size: 0.9rem;
  color: #555;
`;

class NewsList extends React.Component {
  state = {
    stories: [],
    loading: false,
    query: "react",
  };

  componentDidMount() {
    this.fetchStories(this.state.query);
  }

  fetchStories = async (q) => {
    this.setState({ loading: true });
    try {
      const response = await fetch(`https://hn.algolia.com/api/v1/search?tags=story&query=${encodeURIComponent(q)}`);
      const data = await response.json();
      this.setState({ stories: data.hits });
    } finally {
      this.setState({ loading: false });
    }
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.fetchStories(this.state.query);
  };

  render() {
    return (
      <>
        <h1>Hacker News Clone</h1>

        <form onSubmit={this.handleSubmit} style={{ marginBottom: '1rem' }}>
          <input
            value={this.state.query}
            onChange={(e) => this.setState({ query: e.target.value })}
            placeholder="Пошук статей..."
            style={{ width: '70%', padding: '0.5rem', fontSize: '1rem', marginRight: '0.5rem' }}
          />
          <button style={{ padding: '0.6rem 1rem' }}>Пошук</button>
        </form>

        {this.state.loading ? (
          <p>Завантаження...</p>
        ) : (
          this.state.stories.map((story) => (
            <Card key={story.objectID}>
              <Title href={story.url || '#'} target="_blank" rel="noreferrer">
                {story.title || 'Без назви'}
              </Title>
              <Meta>
                 💬 {story.num_comments || 0} | Автор: {story.author || 'Невідомий'}
              </Meta>
            </Card>
          ))
        )}
      </>
    );
  }
}

export default NewsList;